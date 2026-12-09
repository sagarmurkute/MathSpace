import { Resend } from "resend";
import { getServerEnv } from "@/config/env";

let cachedClient: Resend | null = null;

export function getResendClient(): Resend {
  const { resendApiKey } = getServerEnv();

  if (!resendApiKey) {
    throw new Error(
      "RESEND_API_KEY is not configured. Set it in your environment variables."
    );
  }

  if (!cachedClient) {
    cachedClient = new Resend(resendApiKey);
  }

  return cachedClient;
}

export interface SendEmailInput {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export async function sendTransactionalEmail(input: SendEmailInput) {
  const resend = getResendClient();
  const { resendFromEmail } = getServerEnv();

  return resend.emails.send({
    from: resendFromEmail,
    to: input.to,
    subject: input.subject,
    html: input.html,
    text: input.text,
  });
}
