import { NextResponse } from "next/server";
import { destroyAdminSession } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST() {
  try {
    await destroyAdminSession();
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
