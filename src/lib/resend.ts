import { Resend } from "resend";

import { env } from "@/lib/env";

let resendClient: Resend | null = null;

export function getResend() {
  if (!resendClient) {
    resendClient = new Resend(env.resend.apiKey());
  }

  return resendClient;
}
