import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  adminCookieOptions,
  createAdminToken,
  verifyAdminPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const password = typeof body?.password === "string" ? body.password : "";

  try {
    if (!verifyAdminPassword(password)) {
      return NextResponse.json({ error: "管理员密码不正确" }, { status: 401 });
    }
  } catch {
    return NextResponse.json(
      { error: "缺少 ADMIN_PASSWORD 环境变量" },
      { status: 500 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, createAdminToken(), adminCookieOptions());

  return response;
}
