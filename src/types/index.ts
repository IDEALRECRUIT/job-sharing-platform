export interface JobPostingWithRelations {
  id: string;
  title: string;
  description: string;
  requirements: string | null;
  benefits: string | null;
  employmentType: string;
  salaryMin: number | null;
  salaryMax: number | null;
  remotePolicy: string;
  experienceYears: number | null;
  skills: string | null;
  companyId: string;
  prefectureId: string | null;
  city: string | null;
  industryId: string | null;
  occupationId: string | null;
  fee: number | null;
  status: string;
  publishedAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
  company: {
    id: string;
    name: string;
    logoUrl: string | null;
  };
  prefecture: {
    name: string;
  } | null;
  industry: {
    name: string;
  } | null;
  occupation: {
    name: string;
  } | null;
}

export interface JobSearchResponse {
  jobs: JobPostingWithRelations[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Prefecture {
  id: string;
  code: number;
  name: string;
  nameEn: string | null;
  region: string;
}

export interface Industry {
  id: string;
  name: string;
  code: string;
  sortOrder: number;
}

export interface Occupation {
  id: string;
  name: string;
  code: string;
  sortOrder: number;
}

export interface Company {
  id: string;
  name: string;
  logoUrl: string | null;
}

export interface ValidatedRow {
  rowNumber: number;
  data: Record<string, string>;
  isValid: boolean;
  errors: { field: string; message: string }[];
}

export interface UploadResult {
  uploadId: string;
  totalRows: number;
  successRows: number;
  failedRows: number;
  errors: { row: number; message: string }[];
}
