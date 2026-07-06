function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function getSupabaseAnonKey(): string {
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!key) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    );
  }
  return key;
}

export const env = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  supabase: {
    url: () => required("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: getSupabaseAnonKey,
    serviceRoleKey: () => required("SUPABASE_SERVICE_ROLE_KEY"),
  },
  resend: {
    apiKey: () => required("RESEND_API_KEY"),
    fromEmail: () => process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev",
    toEmail: () =>
      process.env.RESEND_TO_EMAIL ?? "nmtradekrusevac@gmail.com",
  },
};

export function hasSupabaseEnv(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  );
}

export function hasResendEnv(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}
