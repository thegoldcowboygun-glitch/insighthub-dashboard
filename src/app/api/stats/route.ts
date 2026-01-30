import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    users: 1245,
    revenue: 12430,
    growth: "+18%"
  });
}
