import { NextResponse } from "next/server";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({
    ok: true,
    environment: process.env.NODE_ENV ?? "development",
  });
}
