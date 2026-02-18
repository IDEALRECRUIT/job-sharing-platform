import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") ?? "";
    const prefecture = searchParams.get("prefecture") ?? "";
    const industry = searchParams.get("industry") ?? "";
    const occupation = searchParams.get("occupation") ?? "";
    const employmentType = searchParams.get("employmentType") ?? "";
    const remotePolicy = searchParams.get("remotePolicy") ?? "";
    const salaryMin = searchParams.get("salaryMin");
    const sort = searchParams.get("sort") ?? "newest";
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") ?? "20")));

    // Build where clause
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {
      status: "ACTIVE",
    };

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    if (prefecture) {
      where.prefectureId = prefecture;
    }

    if (industry) {
      where.industryId = industry;
    }

    if (occupation) {
      where.occupationId = occupation;
    }

    if (employmentType) {
      where.employmentType = employmentType;
    }

    if (remotePolicy) {
      where.remotePolicy = remotePolicy;
    }

    if (salaryMin) {
      where.salaryMax = { gte: parseInt(salaryMin) };
    }

    // Build orderBy
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let orderBy: any = { createdAt: "desc" };
    if (sort === "salary_desc") {
      orderBy = { salaryMax: "desc" };
    } else if (sort === "salary_asc") {
      orderBy = { salaryMin: "asc" };
    }

    const [jobs, total] = await Promise.all([
      prisma.jobPosting.findMany({
        where,
        include: {
          company: {
            select: { id: true, name: true, logoUrl: true },
          },
          prefecture: {
            select: { name: true },
          },
          industry: {
            select: { name: true },
          },
          occupation: {
            select: { name: true },
          },
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.jobPosting.count({ where }),
    ]);

    return NextResponse.json({
      jobs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("Jobs API error:", err);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
