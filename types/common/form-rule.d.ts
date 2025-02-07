import type { FormInstance, FormRules } from 'element-plus';

export interface Form<FormFieldsT> {
  fields: FormFieldsT,
  rules: FormRules<FormFieldsT>
}