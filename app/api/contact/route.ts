import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." },
      { status: 400 },
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot filled in: pretend it worked so bots don't retry.
  if (website) return Response.json({ ok: true });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("[contact] SMTP is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS and CONTACT_TO.");
    return Response.json(
      { error: `Our contact form is temporarily unavailable. Please email us at ${site.contact.email}.` },
      { status: 500 },
    );
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const text = [`Name: ${name}`, `Email: ${email}`, `Subject: ${subject}`, "", message].join("\n");
  const html = `
    <h2 style="margin:0 0 16px">New message from the ${escapeHtml(site.name)} website</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <p style="white-space:pre-wrap;border-top:1px solid #e5e7eb;padding-top:16px">${escapeHtml(message)}</p>
  `;

  try {
    await transporter.sendMail({
      from: `"${site.name} Website" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: { name, address: email },
      subject: `[Website] ${subject}: ${name}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return Response.json(
      { error: `Sorry, we couldn't send your message. Please email us at ${site.contact.email}.` },
      { status: 500 },
    );
  }
}
