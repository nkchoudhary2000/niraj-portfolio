import { NextRequest, NextResponse } from "next/server";

const PROTECTED_PATHS = ["/admin"];

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (!PROTECTED_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const hasSession = request.cookies.get("adminSession");
  if (!hasSession && !searchParams.has("login")) {
    const url = request.nextUrl.clone();
    url.searchParams.set("login", "1");
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
