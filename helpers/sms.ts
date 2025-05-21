export type SmsEncoding = 'GSM_7BIT' | 'GSM_7BIT_EX' | 'UTF16';

export interface SmsCountResult {
  encoding: SmsEncoding;
  length: number;
  per_message: number;
  remaining: number;
  messages: number;
  maximumLength: number;
}

export const SmsCounter = (() => {
  const gsm7bitChars =
    '@Â£$Â¥Ã¨Ã©Ã¹Ã¬Ã²Ã‡\\nÃ˜Ã¸\\rÃ…Ã¥Î”_Î¦Î“Î›Î©Î Î¨Î£Î˜ÎžÃ†Ã¦ÃŸÃ‰ !\\"#Â¤%&\'()*+,-./0123456789:;<=>?Â¡ABCDEFGHIJKLMNOPQRSTUVWXYZÃ„Ã–Ã‘ÃœÂ§Â¿abcdefghijklmnopqrstuvwxyzÃ¤Ã¶Ã±Ã¼Ã ';
  const gsm7bitExChar = '\\^{}\\\\\\[~\\]|â‚¬';
  const gsm7bitRegExp = new RegExp(`^[${gsm7bitChars}]*$`);
  const gsm7bitExRegExp = new RegExp(`^[${gsm7bitChars}${gsm7bitExChar}]*$`);
  const gsm7bitExOnlyRegExp = new RegExp(`^[\\${gsm7bitExChar}]*$`);

  const GSM_7BIT: SmsEncoding = 'GSM_7BIT';
  const GSM_7BIT_EX: SmsEncoding = 'GSM_7BIT_EX';
  const UTF16: SmsEncoding = 'UTF16';

  const messageLength: Record<SmsEncoding, number> = {
    GSM_7BIT: 160,
    GSM_7BIT_EX: 160,
    UTF16: 70,
  };

  const multiMessageLength: Record<SmsEncoding, number> = {
    GSM_7BIT: 153,
    GSM_7BIT_EX: 153,
    UTF16: 67,
  };

  function detectEncoding(text: string): SmsEncoding {
    if (gsm7bitRegExp.test(text)) return GSM_7BIT;
    if (gsm7bitExRegExp.test(text)) return GSM_7BIT_EX;
    return UTF16;
  }

  function countGsm7bitEx(text: string): number {
    return [...text].filter((char) => gsm7bitExOnlyRegExp.test(char)).length;
  }

  function count(text: string): SmsCountResult {
    let maximumLength = 0
    const encoding = detectEncoding(text);
    let length = text.replace(/\n/g, '__').length;

    if (encoding === GSM_7BIT_EX) {
      length += countGsm7bitEx(text);
    }

    let per_message = messageLength[encoding];
    maximumLength = messageLength[encoding]
    if (length > per_message) {
      per_message = multiMessageLength[encoding];
      maximumLength = multiMessageLength[encoding]
    }

    const messages = Math.ceil(length / per_message);
    let remaining = per_message * messages - length;

    if (remaining === 0 && messages === 0) {
      remaining = per_message;
    }

    return {
      encoding,
      length,
      per_message,
      remaining,
      messages,
      maximumLength
    };
  }

  return { count };
})();
