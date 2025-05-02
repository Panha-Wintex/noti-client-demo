export interface CreateTemplateDTO {
  name: string,
  message: string,
  status: boolean
}

export interface TemplateDTO {
  uid: string,
  customer_uid: string,
  name: string,
  message: string,
  status: boolean
}

export interface UpdateTemplateQuery {
  status: boolean
}