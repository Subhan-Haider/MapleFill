import { generateFictionalEmail, generateCanadianPhone, generateCanadianPostalCode } from '@maplefill/generator';

export interface MaskMatch {
  id: string;
  type: 'email' | 'phone' | 'postal_code' | 'sin' | 'name';
  originalValue: string;
  maskedValue: string;
  startIndex: number;
  endIndex: number;
}

export interface MaskResult {
  originalText: string;
  maskedText: string;
  matches: MaskMatch[];
  stats: {
    emailsMasked: number;
    phonesMasked: number;
    postalCodesMasked: number;
    sinsMasked: number;
  };
}

export function maskSensitiveData(input: string): MaskResult {
  const matches: MaskMatch[] = [];
  let maskedText = input;

  let emailsMasked = 0;
  let phonesMasked = 0;
  let postalCodesMasked = 0;
  let sinsMasked = 0;

  // 1. Email detection & masking
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  maskedText = maskedText.replace(emailRegex, (orig) => {
    // If already an example.com/net/org address, leave it
    if (orig.includes('@example.') || orig.includes('@maplefill.')) {
      return orig;
    }
    const fake = generateFictionalEmail({ appendRandomDigits: true });
    matches.push({
      id: `mask_email_${matches.length + 1}`,
      type: 'email',
      originalValue: orig,
      maskedValue: fake,
      startIndex: 0,
      endIndex: 0,
    });
    emailsMasked++;
    return fake;
  });

  // 2. Canadian SIN pattern (9 digits: 123-456-789 or 123 456 789 or 123456789)
  const sinRegex = /\b\d{3}[-\s]?\d{3}[-\s]?\d{3}\b/g;
  maskedText = maskedText.replace(sinRegex, (orig) => {
    // Don't replace if it's already fictional 046- test SIN
    if (orig.startsWith('046')) return orig;
    const fake = `046-458-${Math.floor(100 + Math.random() * 899)}`;
    matches.push({
      id: `mask_sin_${matches.length + 1}`,
      type: 'sin',
      originalValue: orig,
      maskedValue: fake,
      startIndex: 0,
      endIndex: 0,
    });
    sinsMasked++;
    return fake;
  });

  // 3. Canadian Postal Code: A1A 1A1 (Letter, Digit, Letter, space/hyphen, Digit, Letter, Digit)
  const postalRegex = /\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][\s-]?\d[ABCEGHJ-NPRSTV-Z]\d\b/gi;
  maskedText = maskedText.replace(postalRegex, (orig) => {
    const fake = generateCanadianPostalCode('ON');
    matches.push({
      id: `mask_postal_${matches.length + 1}`,
      type: 'postal_code',
      originalValue: orig,
      maskedValue: fake,
      startIndex: 0,
      endIndex: 0,
    });
    postalCodesMasked++;
    return fake;
  });

  // 4. Phone Numbers (North American formatted)
  const phoneRegex = /(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
  maskedText = maskedText.replace(phoneRegex, (orig) => {
    // Don't replace if already safe fictional 555-01XX
    if (orig.includes('555-01') || orig.includes('555.01')) return orig;
    const fake = generateCanadianPhone().formatted;
    matches.push({
      id: `mask_phone_${matches.length + 1}`,
      type: 'phone',
      originalValue: orig,
      maskedValue: fake,
      startIndex: 0,
      endIndex: 0,
    });
    phonesMasked++;
    return fake;
  });

  return {
    originalText: input,
    maskedText,
    matches,
    stats: {
      emailsMasked,
      phonesMasked,
      postalCodesMasked,
      sinsMasked,
    },
  };
}

/**
 * Restores original values by reversing the replacement dictionary.
 */
export function restoreOriginalData(maskedText: string, matches: MaskMatch[]): string {
  let restored = maskedText;
  for (const m of matches) {
    restored = restored.replace(m.maskedValue, m.originalValue);
  }
  return restored;
}
