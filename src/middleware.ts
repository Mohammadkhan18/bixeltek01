import { NextResponse, type NextRequest } from "next/server";
import { isStagingRequest } from "@/lib/staging";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");

  if (isStagingRequest(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)$).*)",
  ],
};
