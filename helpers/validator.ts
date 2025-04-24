/**
 * The function checks if a given text is not empty.
 * @param {string} text - A string value that represents the text to check for existence.
 * @returns The function isExist returns a boolean value.
 */
export function isExist(text: string): boolean {
    return text.length > 0;
  }
  
  /**
   * The function checks if a given string is a valid email address.
   * @param {string} text - The `text` parameter is a string that represents an email address.
   * @returns The function isEmail returns a boolean value.
   */
  export function isEmail(text: string): boolean {
    return /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(text);
  }
  
  /**
   * The function checks if a given string is a valid phone number.
   * @param {string} text - The `text` parameter is a string that represents an phone number.
   * @returns The function isEmail returns a boolean value.
   */
  export function isPhone(text: string): boolean {
    return /^\+[1-9]\d{1,14}$/.test(text);
  }
  
  /**
   * The function checks if a given password has a length of at least 8 characters.
   * @param {string} text - The parameter "text" is a string that represents the password that needs to
   * be checked for its length.
   * @returns a boolean value, which indicates whether the length of the input text is greater than or
   * equal to 8.
   */
  export function isPasswordMatchLength(text: string): boolean {
    return text.length >= 8;
  }
  
  /**
   * The function checks if a given string contains at least two numbers.
   * @param {string} text - The `text` parameter is a string that represents the password that needs to
   * be checked.
   * @returns a boolean value.
   */
  export function isPasswordIncludeNumber(text: string): boolean {
    return (text.match(/[0-9]/g) || []).length >= 2;
  }
  
  /**
   * The function checks if a given text includes special characters commonly used in passwords.
   * @param {string} text - The `text` parameter is a string that represents the password that needs to
   * be checked for syntax.
   * @returns a boolean value.
   */
  export function isPasswordIncludeSyntax(text: string): boolean {
    return /[!@#$%^&*()_+[\]{};':"\\|,.<>/?]+/.test(text);
  }
  
  /**
   * The function `isMatch` checks if two strings are equal.
   * @param {string} text - The `text` parameter is a string that represents the text that you want to
   * compare with another string.
   * @param {string} other - The `other` parameter is a string that represents the text that we want to
   * compare with the `text` parameter.
   * @returns A boolean value indicating whether the two input strings, `text` and `other`, are an exact
   * match.
   */
  export function isMatch(text: string, other: string): boolean {
    return text === other;
  }
  
  export function isLetterUppercase(text: string): boolean {
    return /[A-Z]{1}/.test(text);
  }
  
  /**
   * The function `isValidated` checks if all properties in an object are truthy.
   * @param obj - An object with string keys and any values.
   * @returns a boolean value.
   */
  export function isValidated(obj: { [key: string]: any }): boolean {
    for (const key in obj) {
      if (key === "isValidated") continue;
  
      const properties = obj[key];
  
      if (properties === false || Object.values(properties).includes(false)) {
        return false;
      }
    }
  
    return true;
  }
  
  export function receiverValidator(rule: any, value: any, callback: any) {
    const numbers = value
      .split(/[,|. ]+/)
      .map((num: string) => num.trim())
      .filter((num: string) => num.length > 0);
  
    if (numbers.length > 3) {
      callback(new Error('You can only enter up to 3 phone numbers.'));
      return;
    }
  
    // Check if the user is continuously pressing delimiters
    const lastChar = value.trim().slice(-1);
    if ([',', '|', '.', ' '].includes(lastChar) && numbers.length === 3) {
      callback(new Error('You have reached the maximum number of phone numbers.'));
      return;
    }
  
    callback();
  }