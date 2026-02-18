import { z } from "zod";

export const employmentTypes = [
  "FULL_TIME",
  "CONTRACT",
  "PART_TIME",
  "TEMPORARY",
  "INTERNSHIP",
] as const;

export const remotePolicies = ["ONSITE", "HYBRID", "FULL_REMOTE"] as const;

// Helper to coerce empty strings to null for optional numeric fields
function toNullableNumber(v: unknown): number | null {
  if (v === "" || v === undefined || v === null) return null;
  const n = Number(v);
  return isNaN(n) ? null : n;
}

// Schema for a single row from CSV/Excel
export const jobPostingRowSchema = z.object({
  title: z.string().min(1, "タイトルは必須です").max(200, "タイトルは200文字以内です"),
  description: z.string().min(1, "説明は必須です"),
  requirements: z.string().optional().default(""),
  employmentType: z
    .string()
    .transform((v) => v.toUpperCase().trim())
    .pipe(
      z.enum(employmentTypes, {
        error: `雇用形態は ${employmentTypes.join(", ")} のいずれかを指定してください`,
      })
    ),
  salaryMin: z
    .unknown()
    .transform(toNullableNumber)
    .pipe(z.number().int().min(0).nullable()),
  salaryMax: z
    .unknown()
    .transform(toNullableNumber)
    .pipe(z.number().int().min(0).nullable()),
  prefecture: z.string().optional().default(""),
  city: z.string().optional().default(""),
  remotePolicy: z
    .string()
    .optional()
    .default("ONSITE")
    .transform((v) => v.toUpperCase().trim() || "ONSITE")
    .pipe(
      z.enum(remotePolicies, {
        error: `リモートポリシーは ${remotePolicies.join(", ")} のいずれかを指定してください`,
      })
    ),
  experienceYears: z
    .unknown()
    .transform(toNullableNumber)
    .pipe(z.number().int().min(0).max(50).nullable()),
  skills: z.string().optional().default(""),
  benefits: z.string().optional().default(""),
  fee: z
    .unknown()
    .transform(toNullableNumber)
    .pipe(z.number().min(0).max(100).nullable()),
  industry: z.string().optional().default(""),
  occupation: z.string().optional().default(""),
});

export const jobPostingRowRefinedSchema = jobPostingRowSchema.refine(
  (data) => {
    if (data.salaryMin != null && data.salaryMax != null) {
      return data.salaryMax >= data.salaryMin;
    }
    return true;
  },
  {
    message: "最高給与は最低給与以上である必要があります",
    path: ["salaryMax"],
  }
);

export type JobPostingRow = z.infer<typeof jobPostingRowSchema>;

// CSV template headers (in order)
export const CSV_HEADERS = [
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
] as const;

// Japanese labels for each header
export const CSV_HEADER_LABELS: Record<string, string> = {
  title: "求人タイトル",
  description: "仕事内容",
  requirements: "応募要件",
  employmentType: "雇用形態",
  salaryMin: "最低年収",
  salaryMax: "最高年収",
  prefecture: "都道府県",
  city: "市区町村",
  remotePolicy: "リモートポリシー",
  experienceYears: "必要経験年数",
  skills: "スキル（カンマ区切り）",
  benefits: "福利厚生（カンマ区切り）",
  fee: "紹介手数料（%）",
  industry: "業種コード",
  occupation: "職種コード",
};
