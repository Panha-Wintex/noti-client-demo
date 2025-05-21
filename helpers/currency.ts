export function applyCurrencyFormat(format: string, price: number | string): string {
  if(!format){
    return ` ${price} `
  }
  if (format.includes("{PRICE}")) {
    return format.replace(/\{PRICE\}/g, String(price));
  }
  return `${format} ${price}`;
}