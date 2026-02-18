import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { jobPostingRowSchema } from "@/lib/validators/job-posting";
import { z } from "zod";

const uploadRequestSchema = z.object({
  rows: z.array(z.record(z.string(), z.any())).min(1).max(500),
  companyId: z.string().min(1),
  fileName: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request structure
    const parsed = uploadRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "リクエストが不正です", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { rows, companyId, fileName } = parsed.data;

    // Verify company exists
    const company = await prisma.company.findUnique({
      where: { id: companyId },
    });
    if (!company) {
      return NextResponse.json(
        { error: "指定された企業が見つかりません" },
        { status: 404 }
      );
    }

    // Load reference data for resolution
    const prefectures = await prisma.prefecture.findMany();
    const industries = await prisma.industry.findMany();
    const occupations = await prisma.occupation.findMany();

    const prefectureMap = new Map(prefectures.map((p) => [p.name, p.id]));
    const industryCodeMap = new Map(industries.map((i) => [i.code, i.id]));
    const industryNameMap = new Map(industries.map((i) => [i.name, i.id]));
    const occupationCodeMap = new Map(occupations.map((o) => [o.code, o.id]));
    const occupationNameMap = new Map(occupations.map((o) => [o.name, o.id]));

    // Find an admin user for the upload record (MVP: use first available user)
    const adminUser = await prisma.user.findFirst({
      where: { role: "ADMIN" },
    });
    const companyUser = await prisma.user.findFirst({
      where: { companyId },
    });
    const uploadUserId = companyUser?.id || adminUser?.id;

    if (!uploadUserId) {
      return NextResponse.json(
        { error: "アップロード用ユーザーが見つかりません" },
        { status: 400 }
      );
    }

    // Create the CsvUpload tracking record
    const csvUpload = await prisma.csvUpload.create({
      data: {
        fileName,
        totalRows: rows.length,
        status: "PROCESSING",
        uploadedById: uploadUserId,
        companyId,
      },
    });

    // Process each row
    const errors: { row: number; message: string }[] = [];
    let successCount = 0;

    for (let i = 0; i < rows.length; i++) {
      try {
        // Validate row data
        const validated = jobPostingRowSchema.safeParse(rows[i]);
        if (!validated.success) {
          const messages = validated.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");
          errors.push({ row: i + 1, message: messages });
          continue;
        }

        const row = validated.data;

        // Resolve references
        const prefectureId = row.prefecture
          ? prefectureMap.get(row.prefecture) ?? null
          : null;
        const industryId = row.industry
          ? industryCodeMap.get(row.industry) ??
            industryNameMap.get(row.industry) ??
            null
          : null;
        const occupationId = row.occupation
          ? occupationCodeMap.get(row.occupation) ??
            occupationNameMap.get(row.occupation) ??
            null
          : null;

        // Create job posting
        await prisma.jobPosting.create({
          data: {
            title: row.title,
            description: row.description,
            requirements: row.requirements || null,
            employmentType: row.employmentType,
            salaryMin: row.salaryMin ?? null,
            salaryMax: row.salaryMax ?? null,
            remotePolicy: row.remotePolicy ?? "ONSITE",
            experienceYears: row.experienceYears ?? null,
            skills: row.skills
              ? JSON.stringify(
                  row.skills.split(",").map((s: string) => s.trim()).filter(Boolean)
                )
              : null,
            benefits: row.benefits
              ? JSON.stringify(
                  row.benefits.split(",").map((s: string) => s.trim()).filter(Boolean)
                )
              : null,
            fee: row.fee ?? null,
            city: row.city || null,
            companyId,
            prefectureId,
            industryId,
            occupationId,
            csvUploadId: csvUpload.id,
            status: "DRAFT",
          },
        });
        successCount++;
      } catch (err) {
        errors.push({
          row: i + 1,
          message:
            err instanceof Error ? err.message : "不明なエラーが発生しました",
        });
      }
    }

    // Update the CsvUpload record
    await prisma.csvUpload.update({
      where: { id: csvUpload.id },
      data: {
        status: errors.length === rows.length ? "FAILED" : "COMPLETED",
        successRows: successCount,
        failedRows: errors.length,
        errorLog: errors.length > 0 ? JSON.stringify(errors) : null,
      },
    });

    return NextResponse.json({
      uploadId: csvUpload.id,
      totalRows: rows.length,
      successRows: successCount,
      failedRows: errors.length,
      errors,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
