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
