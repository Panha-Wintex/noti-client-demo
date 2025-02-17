import type { FormInstance, FormRules } from 'element-plus';

export interface IForm<FormFieldsT extends MaybeRef<string | Record<string, any>>> {
  fields: FormFieldsT,
  rules: FormRules<FormFieldsT>
}