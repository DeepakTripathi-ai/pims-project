import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode("mySecretKey");

export async function middleware(req) {
  const cookieStore = await req.cookies; // 🔥 FIX
  const token = cookieStore.get("token")?.value;

  const { pathname } = req.nextUrl;

  const publicRoutes = ["/signin", "/signup"];

  // 🔓 Public routes
  if (publicRoutes.includes(pathname)) {
    if (token) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    return NextResponse.next();
  }

  // 🔐 Protected routes
  if (!token) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  try {
    await jwtVerify(token, SECRET);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }
}

export const config = {
  matcher: [
    "/dashboard",
    "/profile",
    "/documents",
    "/upload",
    "/categories",
    "/search",
  ],
};