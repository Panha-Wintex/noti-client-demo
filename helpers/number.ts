/**
 * The `comma` function takes a number as a string and returns the number formatted with commas.
 * @param {string} number - The `number` parameter is a string representing a numerical value that you
 * want to format with commas.
 * @returns the input number as a string with commas added for thousands separators.
 */
export const decimal = (
    number: string | number | undefined,
    digits: number = 0
  ): string => {
    if (!number) return Number("0").toFixed(digits);
    return Number(Number(number).toFixed(2)).toLocaleString(undefined, {
      minimumFractionDigits: digits,
    });
  };
  
  /**
   * The `percentage` function takes a number or string as input and returns it as a percentage.
   * @param {string | number} number - The `number` parameter can be either a string or a number.
   * @returns a string representation of the input number as a percentage. If the input number is less
   * than 1, it multiplies the number by 100 and appends a '%' sign. Otherwise, it appends a '%' sign
   * directly to the number.
   */
  export const percentage = (number: string | number) => {
    const num = Number(number).toFixed(2);
    return num + "%";
  };
  
  /**
   * The function takes a number as input, converts it to a formatted string with a currency symbol, and
   * returns the result.
   * @param {string | number} number - The "number" parameter can be either a string or a number.
   * @returns a string representation of the input number with a '฿' symbol appended at the end.
   */
  export const price = (number: string | number) => {
    const num = Number(number).toLocaleString();
    return num + "฿";
  };
  
  /**
   * The function `toTwoFloatingPoint` takes a string representation of a number, removes any percentage
   * sign if present, converts it to a floating-point number, and returns it rounded to two decimal
   * places.
   * @param {string} number - The `toTwoFloatingPoint` function takes a string input `number` and checks
   * if it includes a percentage sign (%). If it does, it removes the percentage sign and converts the
   * string to a floating-point number. Then, it returns the number rounded to two decimal places using
   * the `toFixed(
   * @returns The function `toTwoFloatingPoint` takes a string input `number`, checks if it includes a
   * "%" sign, and then converts the string to a floating-point number. If the input includes a "%", it
   * removes the "%" sign before converting. Finally, it returns the floating-point number with exactly
   * two decimal places using the `toFixed(2)` method.
   */
  export const toTwoFloatingPoint = (number: string) => {
    const num = number?.includes("%")
      ? parseFloat(number?.replace("%", ""))
      : parseFloat(number);
    return num.toFixed(2);
  };
  
  export const formatNumberWithCommas = (number: string | number) => {
    const num = Number(number)
    return new Intl.NumberFormat("en-US").format(num);
  }