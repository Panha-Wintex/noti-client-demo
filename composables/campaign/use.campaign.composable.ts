import { errorNotification, successNotification } from "~/helpers/notification";
import { getCampaignService } from "~/services/campaign/get.campaign.service";
import type { Status } from "~/types/common/state.common";
import type {
  CampaignDTO,
  CreateCampaignDTO,
} from "~/types/dto/campaign/campaign.dto";
import type {
  DateTimeQuery,
  PaginatedQuery,
  PaginatedResult,
} from "~/types/dto/pagination.dto";
import type { FormInstance, FormRules } from "element-plus";
import { createCampaignService } from "~/services/campaign/create.campaign.service";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { DEFAULT_LIMIT, DEFAULT_PAGE } from "~/utils/constants/page.constant";
import { cancelCampaignService } from "~/services/campaign/cancel.campaign.service";
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(utc);

interface FormFields {
  name: string;
  senderId: string;
  contactGroup: string[];
  message: string;
  schedule: boolean;
  scheduleDate: string;
  scheduleTime: string;
  timezone: string;
}

interface CampaignQuery extends PaginatedQuery, DateTimeQuery {}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  campaigns: PaginatedResult<CampaignDTO>;
  query: CampaignQuery;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "loading",

    formRef: null,

    form: {
      name: "",
      senderId: "",
      contactGroup: [],
      message: "",
      schedule: false,
      scheduleDate: "",
      scheduleTime: "",
      timezone: "",
    },

    formRules: {
      name: [
        {
          required: true,
          min: 1,
          message: t("validate.name_required"),
          trigger: "blur",
        },
      ],
      senderId: [
        {
          required: true,
          min: 1,
          message: t("validate.sender_id_required"),
          trigger: "change",
        },
      ],
      contactGroup: [
        {
          validator: (rule, value, callback) => {
            Array.isArray(value) && value.length === 0
              ? callback(new Error(t("validate.contact_group_name_required")))
              : callback();
          },
          trigger: "change",
        },
      ],
      message: [
        {
          required: true,
          min: 1,
          message: t("validate.message_required"),
          trigger: "blur",
        },
      ],
      scheduleDate: [
        {
          validator: (rule, value, callback) => {
            state.form.schedule && !value
              ? callback(new Error(t("validate.schedule_date_required")))
              : callback();
          },
          trigger: "change",
        },
      ],
      scheduleTime: [
        {
          validator: (rule, value, callback) => {
            state.form.schedule && !value
              ? callback(new Error(t("validate.schedule_time_required")))
              : callback();
          },
          trigger: "change",
        },
      ],
      timezone: [
        {
          validator: (rule, value, callback) => {
            state.form.schedule && !value
              ? callback(new Error(t("validate.timezone_required")))
              : callback();
          },
          trigger: "change",
        },
      ],
    },

    campaigns: {} as PaginatedResult<CampaignDTO>,
    query: {
      limit: DEFAULT_LIMIT,
      page: DEFAULT_PAGE,
    },
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getCampaignService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: "Something went wrong",
        message: message as string,
      });
      await onError?.();
      return;
    }

    if (data) {
      state.campaigns = data;
      await onSuccess?.();
    }
  };

  const create = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";

    const payload: CreateCampaignDTO = {
      campaign_name: state.form.name,
      sender_id: state.form.senderId,
      contact_groups: [`${state.form.contactGroup}`],
      message: state.form.message,
    };

    if (state.form.schedule) {
      payload.schedule = state.form.schedule;
      payload.schedule_date = dayjs.tz(state.form.scheduleDate, "UTC").format();
      payload.schedule_time = state.form.scheduleTime;
      payload.timezone = state.form.timezone;
    }

    const { status, message } = await createCampaignService({ payload });

    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: "Something went wrong",
        message: message as string,
      });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: "Created Successfully",
      message: "Campaign has been created!",
    });
  };

  const cancel = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";

    const { status, message } = await cancelCampaignService({ path: { uid } });

    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: "Something went wrong",
        message: message as string,
      });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: "Canceled Successfully",
      message: "Campaign has been canceled!",
    });
  };

  return {
    ...toRefs(state),
    get,
    create,
    cancel,
  };
}
