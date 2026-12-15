import { NextResponse, type NextRequest } from "next/server";
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/Contact") { const target = request.nextUrl.clone(); target.pathname = "/contact"; return NextResponse.redirect(target, 308); }
  return NextResponse.next();
}
export const config = { matcher: ["/Contact"] };
