import * as fileSaver from "file-saver";
import * as XLSX from 'xlsx';

export const formatFileSize = (sizeInBytes: number | string): string => {
  const units = ["B", "KB", "MB", "GB", "TB"];

  let index = 0;
  let size = Number(sizeInBytes);

  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index++;
  }

  return `${size ? Math.round(size) : 0} ${units[index]}`;
};

export const downloadFile = (
  data: string,
  fileName: string,
  fileType: string
) => {
  const blob = new Blob([data], { type: `text/${fileType};charset=utf-8` });
  fileSaver.saveAs(blob, fileName);
};

export function exportCSV<T extends object>(data: T[], fileName: string) {
  if (!data.length) {
    console.error('No data to export as CSV');
    return;
  }

  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','),
    ...data.map(row =>
      headers.map(field => JSON.stringify((row as any)[field] ?? '')).join(',')
    )
  ];

  const csvData = csvRows.join('\r\n');

  const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, `${fileName}.csv`);
}

export function exportXLSX<T extends object>(data: T[], fileName: string) {
  if (!data.length) {
    console.error('No data to export as XLSX');
    return;
  }

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  const xlsxData = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

  const blob = new Blob([xlsxData], { type: 'application/octet-stream' });
  triggerDownload(blob, `${fileName}.xlsx`);
}

function triggerDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Export data as CSV or XLSX
 * @param data - array of objects
 * @param options - fileName and fileType
 */
export function exportData<T extends object>(
  data: T[],
  options: { fileName?: string; fileType?: 'csv' | 'xlsx' } = {}
) {
  const { fileName = 'export', fileType = 'csv' } = options;

  if (!data.length) {
    console.error('No data to export');
    return;
  }

  if (fileType === 'csv') {
    exportCSV(data, fileName);
  } else if (fileType === 'xlsx') {
    exportXLSX(data, fileName);
  } else {
    console.error('Unsupported file type');
  }
}
