import express from "express";
import { Resend } from "resend";

const PORT = process.env.PORT || 3001;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
// Sandbox Resend par défaut — fonctionne sans vérification de domaine mais
// n'est pas destiné à la production. Une fois un domaine vérifié dans le
// compte Resend (ex. kumpax.com), passer RESEND_FROM à une adresse dessus
// (ex. "KumpaX <contact@kumpax.com>").
const RESEND_FROM = process.env.RESEND_FROM || "KumpaX <onboarding@resend.dev>";
const CONTACT_TO = process.env.CONTACT_TO || "contact@kumpax.com";

if (!RESEND_API_KEY) {
  // On ne bloque pas le démarrage (utile pour tester le reste de l'API/du
  // conteneur avant d'avoir la clé) mais toute tentative d'envoi échouera
  // explicitement tant qu'elle n'est pas fournie — voir /api/contact.
  console.warn(
    "[api] RESEND_API_KEY absente : le serveur démarre mais /api/contact renverra 500 tant qu'elle n'est pas fournie (voir .env.example).",
  );
}

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

const app = express();
// Nécessaire pour que req.ip reflète l'IP réelle du visiteur (transmise par
// nginx via X-Forwarded-For) plutôt que l'IP interne du conteneur nginx.
app.set("trust proxy", true);
app.use(express.json({ limit: "20kb" }));

// ── Rate limiting minimal, en mémoire ──────────────────────────────────────
// Volume attendu très faible (formulaire de contact d'une landing page) : un
// Map par IP suffit, pas besoin de Redis/service externe pour ça. Un
// redémarrage du conteneur réinitialise les compteurs, ce qui est acceptable
// pour ce cas d'usage.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 min
const RATE_LIMIT_MAX = 5; // 5 envois / IP / fenêtre
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

// Purge périodique pour ne pas laisser grossir la Map indéfiniment.
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of hits) {
    if (now > entry.resetAt) hits.delete(ip);
  }
}, RATE_LIMIT_WINDOW_MS).unref();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LEN = { nom: 200, entreprise: 200, email: 254, telephone: 50, sujet: 200, message: 5000 };

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.post("/api/contact", async (req, res) => {
  const body = req.body || {};

  // Honeypot : champ invisible pour un humain, souvent rempli par les bots
  // qui remplissent tous les champs d'un formulaire sans distinction. On
  // répond succès sans rien envoyer, pour ne pas signaler au bot qu'il a
  // été détecté (il ne réessaiera pas avec une meilleure stratégie).
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.json({ ok: true });
  }

  if (isRateLimited(req.ip)) {
    return res.status(429).json({ ok: false, error: "Trop de messages envoyés récemment. Réessayez dans quelques minutes." });
  }

  const nom = typeof body.nom === "string" ? body.nom.trim() : "";
  const entreprise = typeof body.entreprise === "string" ? body.entreprise.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const telephone = typeof body.telephone === "string" ? body.telephone.trim() : "";
  const sujet = typeof body.sujet === "string" ? body.sujet.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!nom || !email || !message) {
    return res.status(400).json({ ok: false, error: "Nom, email et message sont obligatoires." });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "Adresse email invalide." });
  }
  for (const [field, value] of Object.entries({ nom, entreprise, email, telephone, sujet, message })) {
    if (value.length > MAX_LEN[field]) {
      return res.status(400).json({ ok: false, error: `Le champ ${field} dépasse la longueur autorisée.` });
    }
  }

  if (!resend) {
    console.error("[api] POST /api/contact reçu mais RESEND_API_KEY absente — email non envoyé.");
    return res.status(500).json({ ok: false, error: "Service d'envoi non configuré pour le moment. Réessayez plus tard ou écrivez-nous directement." });
  }

  const subjectLine = sujet ? `[KumpaX] ${sujet} — ${nom}` : `[KumpaX] Nouveau message de ${nom}`;
  const textBody = [
    `Nom : ${nom}`,
    entreprise && `Entreprise : ${entreprise}`,
    `Email : ${email}`,
    telephone && `Téléphone : ${telephone}`,
    sujet && `Sujet : ${sujet}`,
    "",
    message,
  ].filter(Boolean).join("\n");

  const htmlBody = `
    <p><strong>Nom :</strong> ${escapeHtml(nom)}</p>
    ${entreprise ? `<p><strong>Entreprise :</strong> ${escapeHtml(entreprise)}</p>` : ""}
    <p><strong>Email :</strong> ${escapeHtml(email)}</p>
    ${telephone ? `<p><strong>Téléphone :</strong> ${escapeHtml(telephone)}</p>` : ""}
    ${sujet ? `<p><strong>Sujet :</strong> ${escapeHtml(sujet)}</p>` : ""}
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from: RESEND_FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject: subjectLine,
      text: textBody,
      html: htmlBody,
    });
    if (error) {
      console.error("[api] Resend a refusé l'envoi :", error);
      return res.status(502).json({ ok: false, error: "L'envoi a échoué. Réessayez plus tard ou écrivez-nous directement." });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error("[api] Erreur inattendue lors de l'envoi :", err);
    return res.status(502).json({ ok: false, error: "L'envoi a échoué. Réessayez plus tard ou écrivez-nous directement." });
  }
});

app.listen(PORT, () => {
  console.log(`[api] kumpax-landing-api en écoute sur le port ${PORT}`);
});
