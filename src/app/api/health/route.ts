import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: process.env.SERVICE_NAME ?? "gcp-nexus",
    environment: process.env.ENVIRONMENT ?? "unknown",
  });
}