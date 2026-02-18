import Papa from "papaparse";

export interface ParseResult {
  data: Record<string, string>[];
  errors: { row: number; message: string }[];
  fields: string[];
}

export function parseCsvFile(file: File): Promise<ParseResult> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      encoding: "UTF-8",
      transformHeader: (header: string) => header.trim(),
      complete: (results) => {
        resolve({
          data: results.data as Record<string, string>[],
          errors: results.errors.map((e) => ({
            row: e.row ?? -1,
            message: e.message,
          })),
          fields: results.meta.fields ?? [],
        });
      },
      error: (error: Error) => reject(error),
    });
  });
}
