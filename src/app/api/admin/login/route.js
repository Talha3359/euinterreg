import { NextResponse } from "next/server";
import { verifyAdminCredentials, createAdminSession } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();

    const email = String(body?.email || "");
    const password = String(body?.password || "");

    if (!email || !password) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const ok = await verifyAdminCredentials(email, password);
    if (!ok) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    await createAdminSession();

    return NextResponse.json({ ok: true });
  } catch (e) {
    const msg = String(e?.message || "");
    if (msg.includes("ADMIN_EMAIL") || msg.includes("ADMIN_PASSWORD_HASH")) {
      return NextResponse.json(
        { error: "Admin credentials are not configured on the server" },
        { status: 500 }
      );
    }
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
