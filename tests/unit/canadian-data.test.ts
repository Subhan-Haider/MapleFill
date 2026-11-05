import { describe, it, expect } from 'vitest';
import {
  PROVINCES_AND_TERRITORIES,
  PROVINCE_CODES,
  isValidCanadianPostalCode,
  formatCanadianPostalCode,
  isCanadianAreaCode,
} from '@maplefill/canadian-data';

describe('Canadian Geographical & Postal Data', () => {
  it('covers all 13 Canadian provinces and territories', () => {
    expect(PROVINCE_CODES.length).toBe(13);
    expect(PROVINCE_CODES).toContain('AB');
    expect(PROVINCE_CODES).toContain('BC');
    expect(PROVINCE_CODES).toContain('ON');
    expect(PROVINCE_CODES).toContain('QC');
    expect(PROVINCE_CODES).toContain('YT');
    expect(PROVINCE_CODES).toContain('NT');
    expect(PROVINCE_CODES).toContain('NU');
  });

  it('validates authentic Canadian postal code structures', () => {
    expect(isValidCanadianPostalCode('M5V 2T6')).toBe(true);
    expect(isValidCanadianPostalCode('K1A 0B1')).toBe(true);
    expect(isValidCanadianPostalCode('h3z2y7')).toBe(true);
    expect(isValidCanadianPostalCode('T2P 1J9')).toBe(true);
  });

  it('rejects postal codes with illegal characters (D, F, I, O, Q, U)', () => {
    // In Canada, letters D, F, I, O, Q, U are NEVER used anywhere in postal codes
    expect(isValidCanadianPostalCode('D1A 1A1')).toBe(false); // D as first char
    expect(isValidCanadianPostalCode('M1D 1A1')).toBe(false); // D as third char
    expect(isValidCanadianPostalCode('M1A 1O1')).toBe(false); // O as fifth char
    expect(isValidCanadianPostalCode('M1A 1A1')).toBe(true);
  });

  it('formats raw 6-character strings into standard Canadian postal code with space', () => {
    expect(formatCanadianPostalCode('m5v2t6')).toBe('M5V 2T6');
    expect(formatCanadianPostalCode('V6B1A1')).toBe('V6B 1A1');
  });

  it('recognizes valid Canadian area codes', () => {
    expect(isCanadianAreaCode('416')).toBe(true);
    expect(isCanadianAreaCode('604')).toBe(true);
    expect(isCanadianAreaCode('514')).toBe(true);
    expect(isCanadianAreaCode('403')).toBe(true);
    expect(isCanadianAreaCode('867')).toBe(true); // Northern Canada
    expect(isCanadianAreaCode('999')).toBe(false);
  });
});

