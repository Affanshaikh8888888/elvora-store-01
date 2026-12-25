import { NextResponse, type NextRequest } from "next/server";
export function middleware(request:NextRequest){
  if(process.env.ELVORA_ADMIN_PREVIEW_ENABLED!=="true"){
    return NextResponse.redirect(new URL("/admin-unavailable",request.url));
  }
  return NextResponse.next();
}
export const config={matcher:["/admin/:path*"]};
