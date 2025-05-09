export default function () {
  const { t } = useI18n();

  const state = reactive({
    httpCode: [
      {
        uid: "0",
        descriptionEN: "Success",
        descriptionLocal: "Success",
      },
      {
        uid: "-1",
        descriptionEN: "System is not ready. Please try again later",
        descriptionLocal: "System is not ready. Please try again later",
      },
      {
        uid: "-101",
        descriptionEN: "Invalid CP Status",
        descriptionLocal: "สถานะ CP ยังไม่พร้อมให้บริการ",
      },
      {
        uid: "-102",
        descriptionEN:
          "Your service status is not available. Please contact us",
        descriptionLocal:
          "Your service status is not available. Please contact us",
      },
      {
        uid: "-103",
        descriptionEN: "Quota Limit exceed",
        descriptionLocal: "ไม่สามารถส่งได้ ข้อความเกินขีดจำกัด",
      },
      {
        uid: "-104",
        descriptionEN: "Duplicate RefNo",
        descriptionLocal: "RefNo ซ้ำ",
      },
      {
        uid: "-105",
        descriptionEN: "Your account is expired",
        descriptionLocal: "บัญชีของคุณหมดอายุ",
      },
      {
        uid: "-106",
        descriptionEN: "Number of MsnList is over than 1000.",
        descriptionLocal: "Number of MsnList is over than 1000.",
      },
      {
        uid: "-107",
        descriptionEN: "Sno length limit exceed",
        descriptionLocal: "Sno length limit exceed",
      },
      {
        uid: "-108",
        descriptionEN: "Message is null",
        descriptionLocal: "Message is null",
      },
      {
        uid: "-109",
        descriptionEN: "Invalid Msn",
        descriptionLocal: "Invalid Msn",
      },
      {
        uid: "-110",
        descriptionEN: "Invalid User / Invalid Password",
        descriptionLocal: "Not valid User or Password",
      },
      {
        uid: "-111",
        descriptionEN: "Message length exceed 8 concatenated messages",
        descriptionLocal:
          "The length of parameter “Msg” is over than 8 concatenated messages.",
      },
      {
        uid: "-112",
        descriptionEN: "Invalid Sender",
        descriptionLocal:
          "Invalid Sender, this sender does not existed or inactive",
      },
      {
        uid: "-113",
        descriptionEN: "Sender Expire",
        descriptionLocal: "Invalid Sender, this sender is already expired",
      },
      {
        uid: "-114",
        descriptionEN: "Encoding is null",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-115",
        descriptionEN: "MsgType is null",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-116",
        descriptionEN: "TimeStamp is null",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-117",
        descriptionEN: "Invalid Concat",
        descriptionLocal: "Invalid Concat",
      },
      {
        uid: "-118",
        descriptionEN: "Reference Number is null",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-119",
        descriptionEN: "Reference Number length exceed 15 digit",
        descriptionLocal: "Reference Number length exceed 15 digit",
      },
      {
        uid: "-120",
        descriptionEN: "Invalid Encoding",
        descriptionLocal: "Invalid Encoding",
      },
      {
        uid: "-121",
        descriptionEN: "Invalid UserHeader",
        descriptionLocal: "Invalid UserHeader",
      },
      {
        uid: "-122",
        descriptionEN: "Eng message length can not longer than 160 characters",
        descriptionLocal:
          "Eng message length can not longer than 160 characters (Validate when userheader is submitted)",
      },
      {
        uid: "-123",
        descriptionEN: "Thai message length can not longer than 70 characters",
        descriptionLocal:
          "Thai message length can not longer than 70 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-124",
        descriptionEN:
          "Hexadecimal message length can not longer than 280 characters",
        descriptionLocal:
          "Hexadecimal message length can not longer than 280 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-125",
        descriptionEN: "Eng message length can not longer than 153 characters",
        descriptionLocal:
          "Eng message length can not longer than 153 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-126",
        descriptionEN: "Thai message length can not longer than 67 characters",
        descriptionLocal:
          "Thai message length can not longer than 67 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-127",
        descriptionEN:
          "Hexadecimal message length can not longer than 268 characters",
        descriptionLocal:
          "Hexadecimal message length can not longer than 268 characters (Validate when userhader is submitted)",
      },
      {
        uid: "-128",
        descriptionEN: "Invalid TimeStamp",
        descriptionLocal: "Invalid TimeStamp",
      },
      {
        uid: "-129",
        descriptionEN: "Invalid Validperiod",
        descriptionLocal: "Invalid Validperiod",
      },
      {
        uid: "-131",
        descriptionEN: "Invalid msg type",
        descriptionLocal: "Invalid msg type",
      },
      {
        uid: "-132",
        descriptionEN: "Maximum Valid Period is 12 hrs. or 43200 second",
        descriptionLocal: "Maximum Valid Period is 12 hrs. or 43200 second",
      },
      {
        uid: "-133",
        descriptionEN: "Minimum Valid Period is 10 minute. Or 600 second",
        descriptionLocal: "Minimum Valid Period is 10 minute . or 600 second",
      },
      {
        uid: "-134",
        descriptionEN: "User is null",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-135",
        descriptionEN: "Password is null",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-136",
        descriptionEN: "Sno is not number",
        descriptionLocal: "Parameter",
      },
      {
        uid: "-501",
        descriptionEN: "Database is not ready.",
        descriptionLocal:
          "Database is not ready. Please try to post again later.(Ex. 1st 2nd 3rd 4th retry = 1 minute 5nd retry = 10 minute N)",
      },
    ],
  });

  return {
    ...toRefs(state),
  };
}
