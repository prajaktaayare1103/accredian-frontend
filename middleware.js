import { NextResponse } from "next/server";

export function middleware(request) {
  const sessionId = request.cookies.get("sessionId")?.value;
  const { pathname } = request.nextUrl;

  const isPublicRoute = pathname === "/login";

  if (!sessionId && !isPublicRoute) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (sessionId && isPublicRoute) {
    const homeUrl = new URL("/", request.url);
    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|public.pem).*)",
  ],
};
