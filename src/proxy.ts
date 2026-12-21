import { NextResponse } from "next/server";
export function proxy() {
  if (
    process.env.VERCEL_ENV !== "production" && (process.env.VERCEL || process.env.VERCEL_ENV) &&
    (process.env.VERCEL_ENV !== "preview" || process.env.PILOT_PRIVATE !== "1")
  )
    return new NextResponse(null, { status: 404 });
  return NextResponse.next();
}
export const config = { matcher: ["/"] };
