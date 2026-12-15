/** Validation for Dutch business identifiers. Every function takes user input as typed and never throws. */

const compact = (s: string): string => s.replace(/[\s.\-]/g, "").toUpperCase();

/** Remainder of a long numeric string modulo 97, computed in chunks (no BigInt needed). */
function mod97(digits: string): number {
  let rest = 0;
  for (let i = 0; i < digits.length; i += 7) rest = Number(String(rest) + digits.slice(i, i + 7)) % 97;
  return rest;
}

/** Letters to numbers as in ISO 13616 (A=10 ... Z=35). */
const lettersToDigits = (s: string): string => s.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));

const IBAN_LENGTHS: Record<string, number> = { NL: 18, BE: 16, DE: 22, FR: 27, LU: 20, GB: 22, ES: 24, IT: 27, AT: 20, CH: 21, IE: 22, PT: 25, DK: 18, SE: 24, NO: 15, FI: 18, PL: 28 };

/** IBAN check: country length (where known) and the ISO 7064 mod-97 checksum. */
export function isIban(input: string): boolean {
  const s = compact(input);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s)) return false;
  const expected = IBAN_LENGTHS[s.slice(0, 2)];
  if (expected !== undefined && s.length !== expected) return false;
  return mod97(lettersToDigits(s.slice(4) + s.slice(0, 4))) === 1;
}

/** Formats an IBAN in groups of four: "NL91 ABNA 0417 1643 00". */
export function formatIban(input: string): string {
  return compact(input).replace(/(.{4})(?=.)/g, "$1 ");
}

/** KvK (Chamber of Commerce) number: exactly eight digits. */
export function isKvk(input: string): boolean {
  return /^\d{8}$/.test(compact(input));
}

/** Weighted eleven test (elfproef). Weights run from the length down to 2; the last digit weighs `lastWeight`. */
function elevenTest(digits: string, lastWeight: number): number {
  let sum = 0;
  for (let i = 0; i < digits.length - 1; i++) sum += Number(digits[i]) * (digits.length - i);
  return sum + Number(digits[digits.length - 1]) * lastWeight;
}

/** BSN (citizen service number): 8 or 9 digits passing the eleven test with weight -1 on the last digit. */
export function isBsn(input: string): boolean {
  let s = compact(input);
  if (!/^\d{8,9}$/.test(s)) return false;
  s = s.padStart(9, "0");
  if (/^0+$/.test(s)) return false;
  const sum = elevenTest(s, -1);
  return sum % 11 === 0;
}

/**
 * Dutch VAT identification number (btw-id), "NL" + 9 digits + "B" + 2 digits. Valid when either check passes:
 * the mod-97 check used for numbers issued since 2020, or the eleven test used for older numbers.
 */
export function isVatNumber(input: string): boolean {
  const s = compact(input);
  const m = /^NL(\d{9})B(\d{2})$/.exec(s);
  if (!m || m[2] === "00") return false;
  if (mod97(lettersToDigits(s)) === 1) return true;
  return elevenTest(m[1]!, -1) % 11 === 0;
}

/** Dutch postcode: four digits (not starting with 0) and two letters, never SA, SD or SS. */
export function isPostcode(input: string): boolean {
  const s = compact(input);
  return /^[1-9]\d{3}[A-Z]{2}$/.test(s) && !/(SA|SD|SS)$/.test(s);
}

/** Postcode in the usual notation "1234 AB", or null when it is not valid. */
export function formatPostcode(input: string): string | null {
  const s = compact(input);
  return isPostcode(s) ? `${s.slice(0, 4)} ${s.slice(4)}` : null;
}
