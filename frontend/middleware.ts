import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {

  const token =
    request.cookies.get("token")?.value;

  const pathname =
    request.nextUrl.pathname;

  const isAdminRoute =
    pathname.startsWith("/admin");

  const isLoginPage =
    pathname === "/admin/login";

  // =====================================
  // NOT LOGGED IN
  // =====================================
  // Redirect to login
  if (
    isAdminRoute &&
    !token &&
    !isLoginPage
  ) {

    return NextResponse.redirect(
      new URL(
        "/admin/login",
        request.url
      )
    );
  }

  // =====================================
  // ALREADY LOGGED IN
  // =====================================
  // Prevent going back to login page
  if (
    isLoginPage &&
    token
  ) {

    return NextResponse.redirect(
      new URL(
        "/admin/dashboard",
        request.url
      )
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};