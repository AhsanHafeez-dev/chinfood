import { NextResponse } from "next/server";
import menuData from "@/content/menu.json";

/**
 * GET /api/menu — CMS-style JSON feed of the bilingual menu.
 * The page renders from the same source; swap `menuData` for a CMS fetch.
 */
export async function GET() {
  return NextResponse.json(menuData, {
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
