// Vercel serverless function: POST /api/contact
// Sends the contact form to your inbox through Resend (https://resend.com).
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY   your Resend API key (starts with "re_")
//   CONTACT_TO       inbox that receives messages (defaults to the address below)
//   CONTACT_FROM     optional sender, e.g. "Portfolio <hello@yourdomain.com>" once you verify a domain.
//                    Without a verified domain, Resend only allows "onboarding@resend.dev"
//                    and only delivers to the email you signed up with.

const DEFAULT_TO = "yashrajrathod491@gmail.com";
const PURPOSES = new Set([
  "Full-time Opportunity",
  "Internship Opportunity",
  "Project Collaboration",
  "Networking / Discussion",
  "Other Inquiries",
]);

// Simple in-memory rate limit (per warm instance): 5 messages per IP per 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Spam trap field: bots fill it, people never see it.
  if (body.company) return res.status(200).json({ ok: true });

  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 200);
  const purpose = String(body.purpose || "").trim();
  const message = String(body.message || "").trim().slice(0, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !PURPOSES.has(purpose)) {
    return res.status(400).json({ error: "Please fill in every field with a valid email." });
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "Too many messages. Please try again later." });

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: "Email is not configured yet." });

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111">
      <h2 style="margin:0 0 12px">New portfolio message</h2>
      <p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Purpose:</b> ${esc(purpose)}</p>
      <p style="white-space:pre-wrap;border-left:3px solid #a855f7;padding-left:12px">${esc(message)}</p>
    </div>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio Contact <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || DEFAULT_TO],
        reply_to: email,
        subject: `[Portfolio] ${purpose}: ${name}`,
        html,
        text: `Name: ${name}\nEmail: ${email}\nPurpose: ${purpose}\n\n${message}`,
      }),
    });
    if (!r.ok) {
      const detail = await r.text();
      console.error("Resend error", r.status, detail);
      return res.status(502).json({ error: "Could not send the message." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: "Could not send the message." });
  }
}
