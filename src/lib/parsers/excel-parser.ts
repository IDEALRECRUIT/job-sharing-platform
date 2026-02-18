import * as XLSX from "xlsx";

export interface ParseResult {
  data: Record<string, string>[];
  errors: { row: number; message: string }[];
  fields: string[];
}

export function parseExcelFile(file: File): Promise<ParseResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        if (!firstSheetName) {
          resolve({ data: [], errors: [], fields: [] });
          return;
        }
        const firstSheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json<Record<string, string>>(
          firstSheet,
          { defval: "" }
        );
        const headers =
          jsonData.length > 0 ? Object.keys(jsonData[0]) : [];
        resolve({
          data: jsonData,
          errors: [],
          fields: headers,
        });
      } catch (err) {
        reject(
          err instanceof Error
            ? err
            : new Error("ファイルの読み込みに失敗しました")
        );
      }
    };
    reader.onerror = () =>
      reject(new Error("ファイルの読み込みに失敗しました"));
    reader.readAsArrayBuffer(file);
  });
}
