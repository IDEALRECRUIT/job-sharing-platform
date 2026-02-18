import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [industries, occupations] = await Promise.all([
      prisma.industry.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.occupation.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

    return NextResponse.json({ industries, occupations });
  } catch (err) {
    console.error("Filters API error:", err);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
