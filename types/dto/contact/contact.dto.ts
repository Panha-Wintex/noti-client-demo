import type { DocumentUploadType } from "~/types/common/document.common";
import type { PaginatedQuery } from "../pagination.dto";
import type { DefaultRequestPath } from "../path.dto";

export type ContactDTO = {
  uid: string;
  phone: string;
  is_enabled: boolean;
  created_at: string;
  country_code_uid: string;
};

export interface CreateContactDTO {
  phone: string;
  is_enabled: boolean;
}

export interface UploadContactDTO {
  filePath: string;
}

export interface CreateVerifyFileDTO {
  filePath: string;
  type: DocumentUploadType
  country_code_uid: string
}

export interface ContactPath extends DefaultRequestPath {
  group_uid: string
}

export interface ContactQuery extends PaginatedQuery {
  status: boolean
}