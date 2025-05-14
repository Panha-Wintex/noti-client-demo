import dayjs from "dayjs";
import "dayjs/locale/th"; // Thai
import "dayjs/locale/en";
import "dayjs/locale/km"; // Cambodia

/**
 * The `timeAgoHelper` function takes an ISO 8601 string representing a date and returns a
 * human-readable string indicating how long ago that date was.
 * @param {string} iso8601String - The `iso8601String` parameter is a string representing a date and
 * time in ISO 8601 format. This format is commonly used to represent dates and times in a standardized
 * way.
 * @returns a formatted string representing the time difference between the current time and the
 * provided ISO 8601 string. The format of the string is based on the largest time unit that is
 * applicable. For example, if the time difference is more than a year, the function returns a string
 * in the format "X years ago". If the time difference is less than a year but more than a month,
 */
export function timeAgoHelper(iso8601String: string) {
  const { t } = useI18n();

  const unixTimestamp = Date.parse(iso8601String) / 1000;
  const currentUnixTimestamp = Math.floor(Date.now() / 1000);
  const timeDifference = currentUnixTimestamp - unixTimestamp;

  const timeUnits = {
    year: t("year_ago"),
    month: t("month_ago"),
    day: t("day_ago"),
    hour: t("hour_ago"),
    minute: t("minute_ago"),
  } as any;

  function formatTimeUnit(value: number, unit: string) {
    return value >= 0 ? `${value} ${timeUnits[unit]}` : "";
  }

  const years = Math.floor(timeDifference / (365 * 24 * 60 * 60));
  const months = Math.floor(timeDifference / (30 * 24 * 60 * 60));
  const days = Math.floor(timeDifference / (24 * 60 * 60));
  const hours = Math.floor(timeDifference / (60 * 60));
  const minutes = Math.floor(timeDifference / 60);

  if (years > 0) {
    return formatTimeUnit(years, "year");
  } else if (months > 0) {
    return formatTimeUnit(months, "month");
  } else if (days > 0) {
    return formatTimeUnit(days, "day");
  } else if (hours > 0) {
    return formatTimeUnit(hours, "hour");
  } else {
    return formatTimeUnit(minutes, "minute");
  }
}

/**
 * The function checks if a given time is less than 2 hours from the current time.
 * @param isoTime - The `isoTime` parameter is a string representing a time in ISO format. For example,
 * it could be in the format "2022-01-01T12:00:00Z" which represents January 1, 2022, at 12:00:00 UTC.
 * @returns a boolean value indicating whether the given time is less than 2 hours from the current
 * time.
 */
export function isTimeLessThan2HoursFromNow(isoTime: string) {
  // Convert the ISO time string to a Date object
  const time = new Date(isoTime) as any;

  // Get the current time
  const now = new Date() as any;

  // Calculate the time difference in milliseconds
  const timeDifference = now - time;

  // Calculate the time difference in hours
  const hoursDifference = timeDifference / (1000 * 60 * 60);

  // Check if the time is less than 2 hours from now
  return hoursDifference < 2;
}

/**
 * The function checks if the current time is greater than a given input date.
 * @param {string} isoTime - The `isoTime` parameter is a string representing a date and time in ISO
 * 8601 format.
 * @returns a boolean value indicating whether the current time is greater than the input date.
 */
export function isNowLessThanInputDate(isoTime: string) {
  // Convert the ISO time string to a Date object
  const inputDate = new Date(isoTime);

  // Get the current time
  const now = new Date();

  // Check if the current time is greater than the input date
  return now < inputDate;
}

/**
 * The function `timeAsFormat` takes an ISO time string and returns it formatted as 'DD MM YYYY, HH:mm
 * น.'
 * @param {string} isoTime - The `isoTime` parameter is a string representing a date and time in ISO
 * 8601 format.
 * @returns the formatted time in the format 'DD MM YYYY, HH:mm น.'
 */

export function timeAsFormat(isoTime: string) {
  const { locale } = useI18n();
  const date = dayjs(isoTime);
  if (!date.isValid()) {
    return "";
  }
  return date.locale(locale.value).format(`DD MMM YYYY, HH:mm`);
}

/**
 * The function takes an ISO time string and returns it formatted as 'DD MMM YYYY'.
 * @param {string} isoTime - The `isoTime` parameter is a string representing a date and time in ISO
 * 8601 format.
 * @returns the formatted date in the format 'DD MMM YYYY'.
 */
export function dateAsFormat(isoTime: string) {
  const { locale } = useI18n();

  return dayjs(isoTime).locale(locale.value).format("DD MMM YYYY");
}

/**
 * The function convert local to utc.
 * @param {string} isoTime - The `isoTime` parameter is a string representing a date and time in ISO
 * 8601 format.
 * @returns the formatted date uct.
 */
export function convertUCT(isoTime: string) {
  const datetimeLocal = new Date(isoTime);
  return datetimeLocal.toISOString();
}

export const dateTimeAsFormat = (date: string) => {
  const { locale } = useI18n();

  return dayjs(date).locale(locale.value).format('DD MMMM YYYY, HH:mm:ss');
}
