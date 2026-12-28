/**
 * Masks the middle digits of a formatted phone number with `*` while keeping
 * its separators, leading country/operator digits, and trailing digits intact.
 * Default keeps 5 leading digits and 2 trailing digits (masks 6 digits on a
 * standard 13-digit `+62 856-xxxx-xxxx` number → `+62 856-****-**96`).
 */
export function maskPhone(value: string, visibleStart = 5, visibleEnd = 2): string {
  const digits = value.match(/\d/g);
  if (!digits) return value;

  const totalDigits = digits.length;
  if (totalDigits <= visibleStart + visibleEnd) return value;

  const maskUntil = totalDigits - visibleEnd;
  let digitIndex = 0;

  return value.replace(/\d/g, (digit) => {
    const shouldMask = digitIndex >= visibleStart && digitIndex < maskUntil;
    digitIndex += 1;
    return shouldMask ? "*" : digit;
  });
}
