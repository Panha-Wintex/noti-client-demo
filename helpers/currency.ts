export function applyCurrencyFormat(format: string, price: number | string): string {
  // Match various possible placeholders
  const placeholderRegex = /\$\{PRICE\}|\{PRICE\}/;

  if (placeholderRegex.test(format)) {
    return format.replace(placeholderRegex, String(price));
  }

  // If no recognizable placeholder, assume raw format and append price
  return `${format} ${price}`;
}