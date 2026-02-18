import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return "応相談";
  const fmt = (n: number) => `${Math.round(n / 10000)}万円`;
  if (min && max) return `${fmt(min)}〜${fmt(max)}`;
  if (min) return `${fmt(min)}〜`;
  return `〜${fmt(max!)}`;
}

export const employmentTypeLabels: Record<string, string> = {
  FULL_TIME: "正社員",
  CONTRACT: "契約社員",
  PART_TIME: "パートタイム",
  TEMPORARY: "派遣社員",
  INTERNSHIP: "インターン",
};

export const remotePolicyLabels: Record<string, string> = {
  ONSITE: "出社",
  HYBRID: "ハイブリッド",
  FULL_REMOTE: "フルリモート",
};
