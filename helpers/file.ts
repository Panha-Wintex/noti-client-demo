import * as fileSaver from "file-saver";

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
