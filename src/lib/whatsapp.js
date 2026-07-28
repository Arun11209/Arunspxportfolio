import { profile } from "@/data/profile";

/**
 * Builds a wa.me deep link with the contact form's fields pre-filled into
 * the message body. No backend/API involved — this is a pure client-side
 * redirect, exactly as the brief specifies.
 */
export function buildWhatsAppLink(fields) {
  const { name, email, phone, company, subject, message } = fields;

  const lines = [
    `Hi Arun, I'm reaching out from your portfolio.`,
    ``,
    `Name: ${name || "-"}`,
    `Email: ${email || "-"}`,
    `Phone: ${phone || "-"}`,
    `Company: ${company || "-"}`,
    `Subject: ${subject || "-"}`,
    `Message: ${message || "-"}`,
  ];

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${profile.whatsappNumber}?text=${text}`;
}
