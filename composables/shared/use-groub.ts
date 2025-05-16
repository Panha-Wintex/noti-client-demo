import Select from "~/components/icons/Select.vue";
import Close from "~/components/icons/Close.vue";
import WarningFilled from "~/components/icons/WarningFilled.vue";

export default function () {
  const { t } = useI18n();

  const state = reactive({
    httpCode: [
      {
        uid: "0",
        descriptionEN: t("sms_api.success"),
        icon: Select,
      },
      {
        uid: "-1",
        descriptionEN: t("sms_api.system_is_not_ready_please_try_again_later"),
        icon: WarningFilled,
      },
      {
        uid: "-101",
        descriptionEN: t("sms_api.invalid_cp_status"),
        icon: Close,
      },
      {
        uid: "-102",
        descriptionEN: t(
          "sms_api.your_service_status_is_not_available_please_contact_us"
        ),
        icon: WarningFilled,
      },
      {
        uid: "-103",
        descriptionEN: t("sms_api.quota_limit_exceed"),
        icon: WarningFilled,
      },
      {
        uid: "-104",
        descriptionEN: t("sms_api.duplicate_refno"),
        icon: WarningFilled,
      },
      {
        uid: "-105",
        descriptionEN: t("sms_api.your_account_is_expired"),
        icon: WarningFilled,
      },
      {
        uid: "-106",
        descriptionEN: t("sms_api.number_of_snList_is_over_than_1000"),
        icon: WarningFilled,
      },
      {
        uid: "-107",
        descriptionEN: t("sms_api.sno_length_limit_exceed"),
        icon: WarningFilled,
      },
      {
        uid: "-108",
        descriptionEN: t("sms_api.message_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-109",
        descriptionEN: t("sms_api.invalid_msn"),
        icon: Close,
      },
      {
        uid: "-110",
        descriptionEN: t("sms_api.invalid_user_and_password"),
        icon: Close,
      },
      {
        uid: "-111",
        descriptionEN: t(
          "sms_api.message_length_exceed_8_concatenated_messages"
        ),
        icon: WarningFilled,
      },
      {
        uid: "-112",
        descriptionEN: t("sms_api.invalid_sender"),
        icon: Close,
      },
      {
        uid: "-113",
        descriptionEN: t("sms_api.sender_expire"),
        icon: WarningFilled,
      },
      {
        uid: "-114",
        descriptionEN: t("sms_api.encoding_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-115",
        descriptionEN: t("sms_api.msg_type_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-116",
        descriptionEN: t("sms_api.timestamp_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-117",
        descriptionEN: t("sms_api.invalid_concat"),
        icon: Close,
      },
      {
        uid: "-118",
        descriptionEN: t("sms_api.reference_number_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-119",
        descriptionEN: t("sms_api.reference_number_length_exceed_15_digit"),
        icon: WarningFilled,
      },
      {
        uid: "-120",
        descriptionEN: t("sms_api.invalid_encoding"),
        icon: Close,
      },
      {
        uid: "-121",
        descriptionEN: t("sms_api.invalid_userheader"),
        icon: Close,
      },
      {
        uid: "-122",
        descriptionEN: t("sms_api.eng_message_than_160_characters"),
        icon: WarningFilled,
      },
      {
        uid: "-123",
        descriptionEN: t("sms_api.thai_message_than_70_characters"),
        icon: WarningFilled,
      },
      {
        uid: "-124",
        descriptionEN: t("sms_api.hexadecimal_message_than_280_characters"),
        icon: WarningFilled,
      },
      {
        uid: "-125",
        descriptionEN: t("sms_api.eng_message_than_153_characters"),
        icon: WarningFilled,
      },
      {
        uid: "-126",
        descriptionEN: t("sms_api.thai_message_than_67_characters"),
        icon: WarningFilled,
      },
      {
        uid: "-127",
        descriptionEN: t("sms_api.hexadecimal_message_than_268_characters"),
        icon: WarningFilled,
      },
      {
        uid: "-128",
        descriptionEN: t("sms_api.invalid_timeStamp"),
        icon: Close,
      },
      {
        uid: "-129",
        descriptionEN: t("sms_api.invalid_validperiod"),
        icon: Close,
      },
      {
        uid: "-131",
        descriptionEN: t("sms_api.invalid_msg_type"),
        icon: Close,
      },
      {
        uid: "-132",
        descriptionEN: t("sms_api.maximum_valid_period_is_12_hrs"),
        icon: WarningFilled,
      },
      {
        uid: "-133",
        descriptionEN: t("sms_api.maximum_valid_period_is_10_hrs"),
        icon: WarningFilled,
      },
      {
        uid: "-134",
        descriptionEN: t("sms_api.user_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-135",
        descriptionEN: t("sms_api.password_is_null"),
        icon: WarningFilled,
      },
      {
        uid: "-136",
        descriptionEN: t("sms_api.sno_is_not_number"),
        icon: WarningFilled,
      },
      {
        uid: "-501",
        descriptionEN: t("sms_api.database_is_not_ready"),
        icon: WarningFilled,
      },
    ],
  });

  return {
    ...toRefs(state),
  };
}
