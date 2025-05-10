export default function () {
  const { t } = useI18n();

  const state = reactive({
    httpCode: [
      {
        uid: "0",
        descriptionEN: t('sms_api.success'),
        descriptionLocal: "Success",
      },
      {
        uid: "-1",
        descriptionEN: t('sms_api.system_is_not_ready_please_try_again_later'),
        descriptionLocal: "System is not ready. Please try again later",
      },
      {
        uid: "-101",
        descriptionEN: t('sms_api.invalid_cp_status'),
        descriptionLocal: "สถานะ CP ยังไม่พร้อมให้บริการ",
      },
      {
        uid: "-102",
        descriptionEN:
          t('sms_api.your_service_status_is_not_available_please_contact_us'),
        descriptionLocal:
          "Your service status is not available. Please contact us",
      },
      {
        uid: "-103",
        descriptionEN: t('sms_api.quota_limit_exceed'),
        descriptionLocal: "ไม่สามารถส่งได้ ข้อความเกินขีดจำกัด",
      },
      {
        uid: "-104",
        descriptionEN: t('sms_api.duplicate_refno'),
        descriptionLocal: "RefNo ซ้ำ",
      },
      {
        uid: "-105",
        descriptionEN: t('sms_api.your_account_is_expired'),
        descriptionLocal: "บัญชีของคุณหมดอายุ",
      },
      {
        uid: "-106",
        descriptionEN: t('sms_api.number_of_snList_is_over_than_1000'),
        descriptionLocal: "Number of MsnList is over than 1000.",
      },
      {
        uid: "-107",
        descriptionEN: t('sms_api.sno_length_limit_exceed'),
        descriptionLocal: "Sno length limit exceed",
      },
      {
        uid: "-108",
        descriptionEN: t('sms_api.message_is_null'),
        descriptionLocal: "Message is null",
      },
      {
        uid: "-109",
        descriptionEN: t('sms_api.invalid_msn'),
        descriptionLocal: "Invalid Msn",
      },
      {
        uid: "-110",
        descriptionEN: t('sms_api.invalid_user_and_password'),
        descriptionLocal: "Not valid User or Password",
      },
      {
        uid: "-111",
        descriptionEN: t('sms_api.message_length_exceed_8_concatenated_messages'),
        descriptionLocal:
          "The length of parameter “Msg” is over than 8 concatenated messages.",
      },
      {
        uid: "-112",
        descriptionEN: t('sms_api.invalid_sender'),
        descriptionLocal:
          "Invalid Sender, this sender does not existed or inactive",
      },
      {
        uid: "-113",
        descriptionEN: t('sms_api.sender_expire'),
        descriptionLocal: "Invalid Sender, this sender is already expired",
      },
      {
        uid: "-114",
        descriptionEN: t('sms_api.encoding_is_null'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-115",
        descriptionEN: t('sms_api.msg_type_is_null'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-116",
        descriptionEN: t('sms_api.timestamp_is_null'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-117",
        descriptionEN: t('sms_api.invalid_concat'),
        descriptionLocal: "Invalid Concat",
      },
      {
        uid: "-118",
        descriptionEN: t('sms_api.reference_number_is_null'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-119",
        descriptionEN: t('sms_api.reference_number_length_exceed_15_digit'),
        descriptionLocal: "Reference Number length exceed 15 digit",
      },
      {
        uid: "-120",
        descriptionEN: t('sms_api.invalid_encoding'),
        descriptionLocal: "Invalid Encoding",
      },
      {
        uid: "-121",
        descriptionEN: t('sms_api.invalid_userheader'),
        descriptionLocal: "Invalid UserHeader",
      },
      {
        uid: "-122",
        descriptionEN: t('sms_api.eng_message_than_160_characters'),
        descriptionLocal:
          "Eng message length can not longer than 160 characters (Validate when userheader is submitted)",
      },
      {
        uid: "-123",
        descriptionEN: t('sms_api.eng_message_than_160_charathai_message_than_70_characterscters'),
        descriptionLocal:
          "Thai message length can not longer than 70 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-124",
        descriptionEN:
          t('sms_api.hexadecimal_message_than_280_characters'),
        descriptionLocal:
          "Hexadecimal message length can not longer than 280 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-125",
        descriptionEN: t('sms_api.eng_message_than_153_characters'),
        descriptionLocal:
          "Eng message length can not longer than 153 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-126",
        descriptionEN: t('sms_api.thai_message_than_67_characters'),
        descriptionLocal:
          "Thai message length can not longer than 67 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-127",
        descriptionEN:
          t('sms_api.hexadecimal_message_than_268_characters'),
        descriptionLocal:
          "Hexadecimal message length can not longer than 268 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-128",
        descriptionEN: t('sms_api.invalid_timeStamp'),
        descriptionLocal: "Invalid TimeStamp",
      },
      {
        uid: "-129",
        descriptionEN: t('sms_api.invalid_validperiod'),
        descriptionLocal: "Invalid Validperiod",
      },
      {
        uid: "-131",
        descriptionEN: t('sms_api.invalid_msg_type'),
        descriptionLocal: "Invalid msg type",
      },
      {
        uid: "-132",
        descriptionEN: t('sms_api.maximum_valid_period_is_12_hrs'),
        descriptionLocal: "Maximum Valid Period is 12 hrs. or 43200 second",
      },
      {
        uid: "-133",
        descriptionEN: t('sms_api.maximum_valid_period_is_10_hrs'),
        descriptionLocal: "Minimum Valid Period is 10 minute . or 600 second",
      },
      {
        uid: "-134",
        descriptionEN: t('sms_api.user_is_null'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-135",
        descriptionEN: t('sms_api.password_is_null'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-136",
        descriptionEN: t('sms_api.sno_is_not_number'),
        descriptionLocal: "Parameter",
      },
      {
        uid: "-501",
        descriptionEN: t('sms_api.database_is_not_ready'),
        descriptionLocal:
          "Database is not ready. Please try to post again later.(Ex. 1st 2nd 3rd 4th retry = 1 minute 5nd retry = 10 minute N)",
      },
    ],
  });

  return {
    ...toRefs(state),
  };
}
