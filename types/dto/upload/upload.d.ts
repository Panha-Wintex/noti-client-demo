import type { UploadRawFile } from "element-plus";
import type { DocumentUploadType } from "~/types/common/document.common";

export interface UploadDTO {
  filePath: string;
  signedUrl: string;
}

export interface Upload {
  type:
    | "avatar"
    | "contact"
    | "people-certified"
    | "company-certified"
    | "company-document"
    | "invoice"
    | "sender-document"
    | "campaign";
  file: File[];
}

export type CreateUploadDTO = FormData
