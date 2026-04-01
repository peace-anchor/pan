import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type ContactFormData = {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  enquiryType: string;
  message: string;
};

export async function POST(req: Request) {
  try {
    const body: ContactFormData = await req.json();

    // Validate required fields
    if (!body.fullName || !body.email || !body.enquiryType || !body.message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Create nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false, // TLS is used (port 587)
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Verify transporter configuration
    await transporter.verify();

    // Create HTML email content
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; }
            .header { background-color: #09145c; color: white; padding: 20px; border-radius: 4px 4px 0 0; }
            .content { background-color: white; padding: 20px; border: 1px solid #ddd; border-top: none; }
            .footer { background-color: #f0f0f0; padding: 10px; border-radius: 0 0 4px 4px; font-size: 12px; text-align: center; }
            .field { margin-bottom: 16px; }
            .label { font-weight: bold; color: #09145c; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
            .value { color: #555; }
            hr { border: none; border-top: 1px solid #ddd; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2 style="margin: 0;">New Contact Message</h2>
              <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Peace Anchor Network</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Name</div>
                <div class="value">${escapeHtml(body.fullName)}</div>
              </div>
              ${body.organization ? `
              <div class="field">
                <div class="label">Organization</div>
                <div class="value">${escapeHtml(body.organization)}</div>
              </div>
              ` : ''}
              <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:${escapeHtml(body.email)}">${escapeHtml(body.email)}</a></div>
              </div>
              ${body.phone ? `
              <div class="field">
                <div class="label">Phone</div>
                <div class="value">${escapeHtml(body.phone)}</div>
              </div>
              ` : ''}
              <div class="field">
                <div class="label">Enquiry Type</div>
                <div class="value">${escapeHtml(body.enquiryType)}</div>
              </div>
              ${body.subject ? `
              <div class="field">
                <div class="label">Subject</div>
                <div class="value">${escapeHtml(body.subject)}</div>
              </div>
              ` : ''}
              <hr>
              <div class="field">
                <div class="label">Message</div>
                <div class="value" style="white-space: pre-wrap; word-wrap: break-word;">
                  ${escapeHtml(body.message)}
                </div>
              </div>
            </div>
            <div class="footer">
              <p style="margin: 0;">This message was sent through the Peace Anchor Network contact form.</p>
              <p style="margin: 8px 0 0 0;">Reply-To: ${escapeHtml(body.email)}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email to organization
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_TO,
      replyTo: body.email,
      subject: `New Contact: ${body.subject || body.enquiryType}`,
      html: htmlContent,
    });

    // Optional: Send confirmation email to user
    const confirmationHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; }
            .header { background-color: #09145c; color: white; padding: 20px; border-radius: 4px 4px 0 0; }
            .content { background-color: white; padding: 20px; border: 1px solid #ddd; border-top: none; }
            .footer { background-color: #f0f0f0; padding: 10px; border-radius: 0 0 4px 4px; font-size: 12px; text-align: center; }
            hr { border: none; border-top: 1px solid #ddd; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2 style="margin: 0;">Thank You for Contacting Us</h2>
              <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Peace Anchor Network</p>
            </div>
            <div class="content">
              <p>Dear ${escapeHtml(body.fullName)},</p>
              <p>Thank you for reaching out to Peace Anchor Network. We have received your message and will review it carefully.</p>
              <hr>
              <p><strong>Response Timeline:</strong></p>
              <ul style="color: #666; font-size: 14px;">
                <li>General Enquiries: 2–3 business days</li>
                <li>Partnership Requests: 1–3 business days</li>
                <li>Media & Press: 24–48 hours</li>
                <li>Urgent Field Issues: Same day</li>
              </ul>
              <hr>
              <p style="color: #666; font-size: 13px;">
                All communications with PAN are handled with strict confidentiality. 
                We operate under principles of neutrality, accountability, and Do No Harm.
              </p>
              <p style="color: #999; font-size: 12px;">
                If you have any urgent matters, please contact us directly:
                <br>Phone: +254 703 469 944
                <br>Email: info@peaceanchor.org
              </p>
            </div>
            <div class="footer">
              <p style="margin: 0;">© 2024 Peace Anchor Network. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: body.email,
      subject: "Thank you for contacting Peace Anchor Network",
      html: confirmationHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);

    if (error instanceof Error) {
      console.error("Error details:", error.message);
    }

    return NextResponse.json(
      {
        success: false,
        error: "An error occurred while processing your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}

/**
 * Escape HTML special characters to prevent XSS
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}