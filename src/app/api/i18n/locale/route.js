import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, normalizeLocale } from "@/lib/i18n";

export const runtime = "nodejs";

export async function GET(request) {
  const current = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = normalizeLocale(current || DEFAULT_LOCALE);
  return NextResponse.json({ locale });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const locale = normalizeLocale(body?.locale);

    const res = NextResponse.json({ ok: true, locale });
    res.cookies.set({
      name: LOCALE_COOKIE,
      value: locale,
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });

    return res;
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
