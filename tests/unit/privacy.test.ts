import { describe, it, expect } from 'vitest';
import { maskSensitiveData, restoreOriginalData } from '@maplefill/privacy';

describe('Privacy Test Mode', () => {
  it('masks real email addresses, phone numbers, postal codes, and SINs', () => {
    const rawData = `User contact: john.doe@realcorp.com, Cell: 416-987-6543, Postal: M5V 3L9, SIN: 123-456-789.`;
    const result = maskSensitiveData(rawData);

    expect(result.maskedText).not.toContain('john.doe@realcorp.com');
    expect(result.maskedText).toContain('@example.');
    expect(result.maskedText).not.toContain('416-987-6543');
    expect(result.maskedText).toContain('555-01');
    expect(result.maskedText).not.toContain('123-456-789');
    expect(result.maskedText).toContain('046-458-');

    expect(result.stats.emailsMasked).toBe(1);
    expect(result.stats.phonesMasked).toBe(1);
    expect(result.stats.postalCodesMasked).toBe(1);
    expect(result.stats.sinsMasked).toBe(1);
  });

  it('restores original data using the local match mappings', () => {
    const rawData = `Contact: sarah@company.ca with phone 604-555-9876.`;
    const result = maskSensitiveData(rawData);
    const restored = restoreOriginalData(result.maskedText, result.matches);

    expect(restored).toBe(rawData);
  });
});

