import { errorNotification, successNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { CampaignDTO } from "~/types/dto/campaign/campaign.dto";
import type { DateTimeQuery, PaginatedQuery, PaginatedResult } from "~/types/dto/pagination.dto";
import type { FormInstance, FormRules, UploadUserFile } from "element-plus";
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import type { CreateSendWithFileDTO } from "~/types/dto/send.with.file.dto";
import { createSendWithFileService } from "~/services/send-with-file/create.send.with.file.service";
import type { Item } from "~/types/common/select.common";
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(utc);

interface FormFields {
  name: string
  senderId: string
  countryUid: string | null
  document?: UploadUserFile[] | null
  schedule: boolean
  scheduleDate: string
  scheduleTime: string
  timezone: string
}

interface CampaignQuery extends PaginatedQuery, DateTimeQuery { }

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  campaigns: PaginatedResult<CampaignDTO>
  query: CampaignQuery
  verifiedResults: Item<number>[];
}

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",
  
    formRef: null,
  
    form: {
      name: '',
      senderId: "",
      countryUid: "",
      document: [],
      schedule: false,
      scheduleDate: "",
      scheduleTime: "",
      timezone: ""
    },
  
    formRules: {
      name: [
        { required: true, min: 1, message: t('validate.name_required'), trigger: 'blur' }
      ],
      senderId: [
        { required: true, min: 1, message: t('validate.sender_id_required'), trigger: 'change' }
      ],
      countryUid: [
        { required: true, min: 1, message: t('validate.country_required'), trigger: 'change' }
      ],
      document: [
        {
          validator: (rule, value, callback) => {
            //@ts-ignore
            state.form.document.length === 0
              ? callback(new Error(t('validate.file_required')))
              : callback();
          },
          trigger: 'change'
        }
      ],
      scheduleDate: [
        {
          validator: (rule, value, callback) => {
            state.form.schedule && !value
              ? callback(new Error(t('validate.schedule_date_required')))
              : callback();
          },
          trigger: 'change'
        }
      ],
      scheduleTime: [
        {
          validator: (rule, value, callback) => {
            state.form.schedule && !value
              ? callback(new Error(t('validate.schedule_time_required')))
              : callback();
          },
          trigger: 'change'
        }
      ],
      timezone: [
        {
          validator: (rule, value, callback) => {
            state.form.schedule && !value
              ? callback(new Error(t('validate.timezone_required')))
              : callback();
          },
          trigger: 'change'
        }
      ]
    },
  
    campaigns: {} as PaginatedResult<CampaignDTO>,
    query: {},
    verifiedResults: []
  });

  const create = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
      
      const payload: CreateSendWithFileDTO = {
        campaign_name: state.form.name,
        sender_id: state.form.senderId,
        schedule: state.form.schedule,
        schedule_date: '',
        schedule_time: state.form.scheduleTime,
        timezone: state.form.timezone
      }

      if(state.form.scheduleDate){
        payload.schedule_date = dayjs.tz(state.form.scheduleDate, 'UTC').format()
      }

      if (state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.file_path = state.form.document[0].response.data[0].filePath as string
      }

      const { status, message } = await createSendWithFileService({ payload })

      state.status = "completed";

      if (status === "error") {
        errorNotification({ title: t('something_wrong'), message: message as string })
        await onError?.()
        return
      }

      await onSuccess?.()
      successNotification({ title: t('notification.created_successfully'), message: t('notification.campaign_created') })
    });
  };

   // --- Workaround for el-upload validation ---
  // Call this after file upload success or remove event
  const validateDocumentField = () => {
    if (state.formRef) {
      // Validate only the document field
      state.formRef.validateField && state.formRef.validateField('document');
    }
  };

  // Use flush: 'post' and immediate: false to minimize duplicate triggers
  // force validation on document change 
  watch(
    () => state.form.document,
    () => {
      validateDocumentField()
    },
    { flush: 'post'}
  )

  return {
    ...toRefs(state),
    create
  };
}