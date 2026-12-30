const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => persianDigits[Number(d)] ?? d);
}

/** Display prices in toman (internal unit: rial). */
export function formatTomanFromRial(rial: number): string {
  const toman = Math.round(rial / 10);
  const formatted = toman.toLocaleString("fa-IR");
  return `${formatted} تومان`;
}

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("09")) {
    return toPersianDigits(`${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`);
  }
  return toPersianDigits(digits);
}