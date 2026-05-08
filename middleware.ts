import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET =
  process.env.AUTH_SECRET || "dev-insecure-secret-change-me-please-32+";
const secretKey = new TextEncoder().encode(SECRET);
const COOKIE = "tm_admin";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect /admin/* (except /admin/login)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const token = req.cookies.get(COOKIE)?.value;
    if (!token) {
      const url = new URL("/admin/login", req.url);
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
    try {
      await jwtVerify(token, secretKey);
    } catch {
      const url = new URL("/admin/login", req.url);
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
