import { NextRequest, NextResponse } from "next/server";

const TEMPLATE_HEADERS = [
  "title",
  "description",
  "requirements",
  "employmentType",
  "salaryMin",
  "salaryMax",
  "prefecture",
  "city",
  "remotePolicy",
  "experienceYears",
  "skills",
  "benefits",
  "fee",
  "industry",
  "occupation",
];

const EXAMPLE_ROWS = [
  [
    "フロントエンドエンジニア",
    "React/TypeScriptを用いたWebアプリケーション開発",
    "React経験3年以上、TypeScript必須",
    "FULL_TIME",
    "5000000",
    "8000000",
    "東京都",
    "渋谷区",
    "HYBRID",
    "3",
    "React,TypeScript,Next.js",
    "社会保険完備,リモートワーク可,フレックスタイム",
    "35",
    "IT",
    "ENGINEER",
  ],
  [
    "営業マネージャー",
    "法人向けソリューション営業のチームマネジメント",
    "営業経験5年以上、マネジメント経験2年以上",
    "FULL_TIME",
    "6000000",
    "10000000",
    "大阪府",
    "大阪市北区",
    "ONSITE",
    "5",
    "法人営業,マネジメント,プレゼンテーション",
    "社会保険完備,インセンティブ制度,退職金制度",
    "30",
    "CONSULTING",
    "SALES",
  ],
];

function escapeCSV(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "csv";

  // BOM for Japanese Excel compatibility
  const BOM = "\uFEFF";

  const headerLine = TEMPLATE_HEADERS.map(escapeCSV).join(",");
  const dataLines = EXAMPLE_ROWS.map((row) =>
    row.map(escapeCSV).join(",")
  );

  const csv = BOM + [headerLine, ...dataLines].join("\r\n");

  if (format === "xlsx") {
    // For Excel format, we still return CSV but with .xlsx extension
    // In a production environment, you'd use SheetJS server-side
    // For MVP, CSV works well with Excel
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="job-upload-template.csv"',
      },
    });
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="job-upload-template.csv"',
    },
  });
}
