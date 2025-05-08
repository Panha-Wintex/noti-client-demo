import type { FormInstance, FormRules } from "element-plus";
import { errorNotification, successNotification } from "~/helpers/notification";
import { getUserService } from "~/services/user/get.user.service";
import { updateUserAddressService } from "~/services/user/update.user.address.service";
import type { Status } from "~/types/common/state.common";
import type { UserAddressDTO, UserDTO } from "~/types/dto/user/user.dto";

interface FormFields {
  address: string,
  district: string,
  province: string,
  postalCode: string,
  country: string,
  website: string,
  taxNumber: string,
  businessType: string,
  company: string
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
}

export default function () {
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    formRef: null,
    form: {
      address: "",
      district: "",
      province: "",
      postalCode: "",
      country: "",
      website: "",
      taxNumber: "",
      businessType: "",
      company: ""
    },
    formRules: {
      address: [
        { required: true, min: 1, message: 'Address is required', trigger: 'blur' }
      ],
      district: [
        { required: true, min: 1, message: 'District is required', trigger: 'blur' }
      ],
      province: [
        { required: true, min: 1, message: 'Province is required', trigger: 'blur' }
      ],
      postalCode: [
        { required: true, min: 1, message: 'Postal Code is required', trigger: 'blur' }
      ],
      country: [
        { required: true, min: 1, message: 'Country is required', trigger: 'blur' }
      ],
      taxNumber: [
        { required: true, min: 1, message: 'Tax Number is required', trigger: 'blur' }
      ],
      businessType: [
        { required: true, min: 1, message: 'Business Type is required', trigger: 'blur' }
      ],
      company: [
        { required: true, min: 1, message: 'Company is required', trigger: 'blur' }
      ]
    }
  });

  const setForm = (data: UserDTO | null) => {
    state.form.address = data?.address?.line_1 || "",
    state.form.district = data?.address?.district || "",
    state.form.province = data?.address?.province || "",
    state.form.postalCode = data?.address?.postal_code || "",
    state.form.country = data?.address?.country || "",
    state.form.website = data?.address?.website || "",
    state.form.taxNumber = data?.address?.tax_id || "",
    state.form.businessType = data?.address?.business_type || "",
    state.form.company = data?.address?.fullname || ""
  }

  const update = async (
      onSuccess?: () => Promise<void> | void, 
      onError?: () => Promise<void> | void
    ) => {
      
      if (!state.formRef) return;
  
      await state.formRef.validate(async (valid, fields) => {
        if (!valid) return;
  
        state.status = 'pending'
        const payload: UserAddressDTO = {
          line_1: state.form.address,
          district: state.form.district,
          province: state.form.province,
          postal_code: state.form.postalCode,
          country: state.form.country,
          website: state.form.website,
          tax_id: state.form.taxNumber,
          business_type: state.form.businessType,
          fullname: state.form.company,
        }

        const { status, message } = await updateUserAddressService({ payload })
        state.status = "completed";
  
        if (status === "error") {
          errorNotification({title: t("something_wrong"), message: message})
          await onError?.()
          return
        }
  
        await onSuccess?.()
        successNotification({ title: 'Updated Successfully', message: 'Address has been updated!'})
      });
    }

    

  return {
    ...toRefs(state),
    setForm,
    update
  };
}