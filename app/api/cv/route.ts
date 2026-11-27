import { NextRequest, NextResponse } from "next/server";
import { resolveDirectCvUrl } from "@/lib/cv-data";

export const dynamic = "force-dynamic";

const DEFAULT_EXTERNAL_CV_URL =
  "https://drive.google.com/file/d/10Eeuk0-Sefn8RYVn4oB3ggZg-BI24QRs/view?usp=drive_link";

export async function GET(request: NextRequest) {
  const configuredUrl =
    process.env.CV_URL?.trim() ||
    process.env.NEXT_PUBLIC_CV_URL?.trim() ||
    DEFAULT_EXTERNAL_CV_URL;
  const resolved = resolveDirectCvUrl(configuredUrl);
  const redirectTarget = resolved.startsWith("/")
    ? new URL(resolved, request.url)
    : resolved;

  const response = NextResponse.redirect(redirectTarget, { status: 307 });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}
