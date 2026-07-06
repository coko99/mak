import { NextResponse } from "next/server";

import { hasResendEnv, hasSupabaseEnv } from "@/lib/env";

export async function GET() {
  return NextResponse.json({
    ok: true,
    services: {
      supabase: hasSupabaseEnv(),
      resend: hasResendEnv(),
    },
    appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  });
}
