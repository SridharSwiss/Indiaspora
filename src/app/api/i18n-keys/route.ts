import { NextResponse } from "next/server";
import { extractedKeys } from "@/lib/i18n/extract";

// Local extraction only (I18N_EXTRACT=1): lists every phrase rendered through tr().
export const dynamic = "force-dynamic";
export function GET() {
  if (process.env.I18N_EXTRACT !== "1") return NextResponse.json({ error: "disabled" }, { status: 404 });
  return NextResponse.json(extractedKeys());
}
