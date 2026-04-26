import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// ─── Types ───────────────────────────────────
interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// ─── Transporter ─────────────────────────────
function createTransporter() {
  return nodemailer.createTransport({
    host:   process.env.SMTP_HOST!,
    port:   Number(process.env.SMTP_PORT!),
    secure: false, // STARTTLS on 587
    requireTLS: true,
    auth: {
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
    // Explicit TLS options — fixes Gmail rejections
    tls: {
      rejectUnauthorized: true,
      minVersion: "TLSv1.2",
    },
  });
}

// ─── Subject labels ───────────────────────────
const SUBJECT_LABELS: Record<string, string> = {
  partnership: "Partnership Inquiry",
  donation:    "Donation / Support",
  volunteer:   "Volunteering",
  media:       "Media & Press",
  general:     "General Question",
};

// ─── 1. Admin notification ────────────────────
function adminMail(data: ContactPayload) {
  const label = SUBJECT_LABELS[data.subject] ?? data.subject;
  const safeMsg = data.message.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

  return {
    from:    `"PAN Website" <${process.env.SMTP_FROM}>`,
    to:      process.env.SMTP_TO,                    // quantedgelimited@gmail.com
    replyTo: data.email,                             // clicking Reply goes to sender
    subject: `[${label}] Message from ${data.name}`,
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#f7faf8;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f7faf8;padding:32px 0;">
<tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
  <tr><td style="background:#1a3d2b;padding:26px 32px;">
    <p style="margin:0;color:#fff;font-size:16px;font-weight:700;font-family:Georgia,serif;">⚓ Peace Anchor Network</p>
    <p style="margin:3px 0 0;color:#00a650;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">New Contact Message</p>
  </td></tr>
  <tr><td style="height:3px;background:linear-gradient(to right,#00a650,#fff200,#00a650);"></td></tr>
  <tr><td style="padding:28px 32px;">
    <p style="margin:0 0 16px;font-size:13px;color:#6b7280;">A new message was submitted via the website contact form.</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f7faf8;border-radius:10px;margin-bottom:20px;">
      <tr><td style="padding:16px 20px;">
        <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:8px;">
          <tr>
            <td style="width:80px;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;padding:4px 0;vertical-align:top;">Name</td>
            <td style="font-size:13px;color:#1a3d2b;font-weight:600;padding:4px 0;">${data.name}</td>
          </tr>
        </table>
        <table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:8px;">
          <tr>
            <td style="width:80px;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;padding:4px 0;vertical-align:top;">Email</td>
            <td style="font-size:13px;color:#1a3d2b;font-weight:600;padding:4px 0;"><a href="mailto:${data.email}" style="color:#00a650;">${data.email}</a></td>
          </tr>
        </table>
        <table cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td style="width:80px;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;padding:4px 0;vertical-align:top;">Subject</td>
            <td style="font-size:13px;color:#1a3d2b;font-weight:600;padding:4px 0;">${label}</td>
          </tr>
        </table>
      </td></tr>
    </table>
    <p style="margin:0 0 8px;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Message</p>
    <div style="background:#f0faf5;border-left:3px solid #00a650;border-radius:0 8px 8px 0;padding:14px 18px;margin-bottom:24px;">
      <p style="margin:0;font-size:13px;color:#374151;line-height:1.8;white-space:pre-wrap;">${safeMsg}</p>
    </div>
    <a href="mailto:${data.email}" style="display:inline-block;background:#00a650;color:#fff;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:50px;">
      Reply to ${data.name} →
    </a>
  </td></tr>
  <tr><td style="padding:14px 32px;border-top:1px solid #f3f4f6;text-align:center;">
    <p style="margin:0;font-size:11px;color:#9ca3af;">Sent from <a href="https://peaceanchor.org" style="color:#00a650;text-decoration:none;">peaceanchor.org</a></p>
  </td></tr>
</table>
</td></tr>
</table>
</body></html>`,
    text: `New contact — Peace Anchor Network\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${label}\n\nMessage:\n${data.message}\n\nReply to: ${data.email}`,
  };
}

// ─── 2. Sender confirmation ───────────────────
function autoReplyMail(data: ContactPayload) {
  const label  = SUBJECT_LABELS[data.subject] ?? data.subject;
  const safeMsg = data.message.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const sentAt = new Date().toLocaleString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit", timeZoneName: "short",
  });
  const firstName = data.name.split(" ")[0];

  return {
    // KEY FIX: from must exactly match SMTP_USER for Gmail to allow sending
    from:    `"Peace Anchor Network" <${process.env.SMTP_USER}>`,
    to:      data.email,   // ← the person who filled the form
    subject: `✔ Your message has been received — Peace Anchor Network`,
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#f7faf8;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f7faf8;padding:32px 0;">
<tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">

  <!-- Header -->
  <tr><td style="background:#1a3d2b;padding:30px 32px;text-align:center;">
    <p style="margin:0 0 4px;font-size:26px;">⚓</p>
    <p style="margin:0;color:#fff;font-size:18px;font-weight:700;font-family:Georgia,serif;">Peace Anchor Network</p>
    <p style="margin:4px 0 0;color:#00a650;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Anchoring Peace · Ending Hunger</p>
  </td></tr>
  <tr><td style="height:3px;background:linear-gradient(to right,#00a650,#fff200,#00a650);"></td></tr>

  <!-- Success badge -->
  <tr><td style="padding:28px 32px 0;text-align:center;">
    <div style="display:inline-block;background:#e8f7ef;border-radius:50px;padding:10px 22px;">
      <p style="margin:0;font-size:13px;font-weight:700;color:#00a650;">✔ &nbsp;Your message has been sent successfully</p>
    </div>
  </td></tr>

  <!-- Greeting -->
  <tr><td style="padding:24px 32px 8px;">
    <p style="margin:0 0 12px;font-size:18px;font-weight:700;color:#1a3d2b;font-family:Georgia,serif;">Thank you, ${firstName}.</p>
    <p style="margin:0;font-size:13px;color:#4b5563;line-height:1.8;">
      We have received your message and a member of our team will get back to you within
      <strong style="color:#1a3d2b;">24 hours</strong>. Below is a full copy of what you sent for your records.
    </p>
  </td></tr>

  <!-- Message details table -->
  <tr><td style="padding:16px 32px;">
    <p style="margin:0 0 10px;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1.5px;">Your Message Details</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">

      <!-- From -->
      <tr>
        <td style="padding:12px 16px;width:85px;background:#f9fafb;border-right:1px solid #f0f0f0;border-bottom:1px solid #f0f0f0;vertical-align:top;">
          <p style="margin:0;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">From</p>
        </td>
        <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #f0f0f0;">
          <p style="margin:0;font-size:13px;color:#1a3d2b;font-weight:600;">${data.name}</p>
          <p style="margin:2px 0 0;font-size:11px;color:#6b7280;">${data.email}</p>
        </td>
      </tr>

      <!-- To -->
      <tr>
        <td style="padding:12px 16px;background:#f9fafb;border-right:1px solid #f0f0f0;border-bottom:1px solid #f0f0f0;vertical-align:top;">
          <p style="margin:0;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">To</p>
        </td>
        <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #f0f0f0;">
          <p style="margin:0;font-size:13px;color:#1a3d2b;font-weight:600;">Peace Anchor Network</p>
          <p style="margin:2px 0 0;font-size:11px;color:#6b7280;">info@peaceanchor.org</p>
        </td>
      </tr>

      <!-- Subject -->
      <tr>
        <td style="padding:12px 16px;background:#f9fafb;border-right:1px solid #f0f0f0;border-bottom:1px solid #f0f0f0;vertical-align:top;">
          <p style="margin:0;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Subject</p>
        </td>
        <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #f0f0f0;">
          <p style="margin:0;font-size:13px;color:#1a3d2b;font-weight:600;">${label}</p>
        </td>
      </tr>

      <!-- Sent -->
      <tr>
        <td style="padding:12px 16px;background:#f9fafb;border-right:1px solid #f0f0f0;border-bottom:1px solid #f0f0f0;vertical-align:top;">
          <p style="margin:0;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Sent</p>
        </td>
        <td style="padding:12px 16px;background:#fff;border-bottom:1px solid #f0f0f0;">
          <p style="margin:0;font-size:12px;color:#6b7280;">${sentAt}</p>
        </td>
      </tr>

      <!-- Full message -->
      <tr>
        <td style="padding:12px 16px;background:#f9fafb;border-right:1px solid #f0f0f0;vertical-align:top;">
          <p style="margin:0;font-size:10px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Message</p>
        </td>
        <td style="padding:14px 16px;background:#fff;">
          <p style="margin:0;font-size:13px;color:#374151;line-height:1.85;white-space:pre-wrap;">${safeMsg}</p>
        </td>
      </tr>

    </table>
  </td></tr>

  <!-- What happens next -->
  <tr><td style="padding:4px 32px 20px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0faf5;border-radius:10px;">
      <tr><td style="padding:16px 20px;">
        <p style="margin:0 0 8px;font-size:10px;font-weight:700;color:#1a7a4a;text-transform:uppercase;letter-spacing:1.5px;">What happens next</p>
        <p style="margin:0 0 5px;font-size:12px;color:#4b5563;line-height:1.7;">
          📬 &nbsp;Our team will reply to <strong>${data.email}</strong> within 24 hours.
        </p>
        <p style="margin:0;font-size:12px;color:#4b5563;line-height:1.7;">
          📞 &nbsp;Urgent? Call us on <strong>+252 616 620 768</strong> or <strong>+254 703 469 944</strong>.
        </p>
      </td></tr>
    </table>
  </td></tr>

  <!-- CTA -->
  <tr><td style="padding:0 32px 28px;text-align:center;">
    <a href="https://peaceanchor.org/ourwork"
      style="display:inline-block;background:#00a650;color:#fff;font-size:13px;font-weight:700;text-decoration:none;padding:12px 26px;border-radius:50px;">
      Explore Our Work →
    </a>
  </td></tr>

  <!-- Footer -->
  <tr><td style="padding:14px 32px;border-top:1px solid #f3f4f6;text-align:center;">
    <p style="margin:0;font-size:11px;color:#9ca3af;">© ${new Date().getFullYear()} Peace Anchor Network · Somalia Nationwide Operations</p>
    <p style="margin:3px 0 0;font-size:11px;color:#9ca3af;">
      You received this because you contacted us at
      <a href="https://peaceanchor.org" style="color:#00a650;text-decoration:none;">peaceanchor.org</a>
    </p>
  </td></tr>

</table>
</td></tr>
</table>
</body></html>`,
    text: `✔ Message sent — Peace Anchor Network\n\nHi ${firstName},\n\nYour message has been received. Here is your copy:\n\nFROM:    ${data.name} <${data.email}>\nTO:      Peace Anchor Network <info@peaceanchor.org>\nSUBJECT: ${label}\nSENT:    ${sentAt}\n\nMESSAGE:\n--------\n${data.message}\n--------\n\nWe will reply to ${data.email} within 24 hours.\nUrgent? +252 616 620 768 / +254 703 469 944\n\nPeace Anchor Network — https://peaceanchor.org`,
  };
}

// ─── Validation ──────────────────────────────
function validate(body: unknown): ContactPayload {
  if (!body || typeof body !== "object") throw new Error("Invalid request body.");
  const { name, email, subject, message } = body as Record<string, unknown>;

  if (!name || typeof name !== "string" || name.trim().length < 2)
    throw new Error("Please provide a valid name (at least 2 characters).");
  if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error("Please provide a valid email address.");
  if (!subject || typeof subject !== "string" || !subject.trim())
    throw new Error("Please select a subject.");
  if (!message || typeof message !== "string" || message.trim().length < 10)
    throw new Error("Message must be at least 10 characters.");
  if (message.trim().length > 5000)
    throw new Error("Message is too long (max 5000 characters).");

  return {
    name:    name.trim(),
    email:   email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
  };
}

// ─── Rate limiting ────────────────────────────
const rateMap = new Map<string, { count: number; resetAt: number }>();
function checkRate(ip: string): void {
  const now = Date.now(), WINDOW = 60_000, LIMIT = 3;
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) { rateMap.set(ip, { count: 1, resetAt: now + WINDOW }); return; }
  if (entry.count >= LIMIT) throw new Error("TOO_MANY_REQUESTS");
  entry.count++;
}

// ─── POST handler ─────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";
    checkRate(ip);

    const raw  = await req.json();
    const data = validate(raw);

    const transporter = createTransporter();

    // ── Send admin email first (required) ──
    await transporter.sendMail(adminMail(data));

    // ── Send auto-reply separately so its failure doesn't block the response ──
    transporter.sendMail(autoReplyMail(data)).catch((err) => {
      // Log the exact error so you can debug in server logs
      console.error("[Contact API] Auto-reply FAILED:", {
        to:    data.email,
        error: err?.message ?? err,
        code:  err?.code,
        response: err?.response,
      });
    });

    return NextResponse.json({ message: "Message sent successfully." }, { status: 200 });

  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unexpected error.";

    if (msg === "TOO_MANY_REQUESTS") {
      return NextResponse.json({ error: "Too many requests. Please wait a minute before trying again." }, { status: 429 });
    }
    if (/^(Please|Message|Invalid)/.test(msg)) {
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    console.error("[Contact API] Admin mail FAILED:", err);
    return NextResponse.json(
      { error: "Failed to send your message. Please email us directly at info@peaceanchor.org" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405 });
}