// Thin Resend client over fetch. Docs: https://resend.com/docs/api-reference/emails/send-email
// Scheduled sends: pass scheduledAt (max 30 days ahead). Cancel with cancelEmail(id).
const API = "https://api.resend.com";

export const resendEnabled = () => Boolean(process.env.RESEND_API_KEY);
export const fromAddress = () => process.env.RESEND_FROM || "AutoIkigai <team@updates.autoikigai.space>";

export type OutEmail = {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  scheduledAt?: number; // epoch ms
  attachments?: { filename: string; content: string }[]; // content is base64
  idempotencyKey?: string;
  tags?: { name: string; value: string }[];
};

async function call(path: string, body: unknown, idempotencyKey?: string) {
  const res = await fetch(API + path, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Resend ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

/** Returns the Resend email id, or null when Resend is not configured. */
export async function sendEmail(e: OutEmail): Promise<string | null> {
  if (!resendEnabled()) return null;
  const j = await call(
    "/emails",
    {
      from: fromAddress(),
      to: e.to,
      subject: e.subject,
      html: e.html,
      text: e.text,
      ...(e.replyTo ? { reply_to: e.replyTo } : {}),
      ...(e.scheduledAt ? { scheduled_at: new Date(e.scheduledAt).toISOString() } : {}),
      ...(e.attachments ? { attachments: e.attachments } : {}),
      ...(e.tags ? { tags: e.tags } : {}),
    },
    e.idempotencyKey,
  );
  return (j.id as string) ?? null;
}

/** Cancels a scheduled email. Already-sent or unknown ids are ignored. */
export async function cancelEmail(id: string): Promise<void> {
  if (!resendEnabled()) return;
  try {
    await call(`/emails/${encodeURIComponent(id)}/cancel`, {});
  } catch (err) {
    console.warn("[resend cancel]", id, err instanceof Error ? err.message : err);
  }
}
