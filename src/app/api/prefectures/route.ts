import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const prefectures = await prisma.prefecture.findMany({
      orderBy: { code: "asc" },
    });

    // Group by region
    const grouped: Record<string, typeof prefectures> = {};
    for (const p of prefectures) {
      if (!grouped[p.region]) {
        grouped[p.region] = [];
      }
      grouped[p.region].push(p);
    }

    return NextResponse.json({ prefectures, grouped });
  } catch (err) {
    console.error("Prefectures API error:", err);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
