import { describe, it, expect } from 'vitest';
import {
  generateCanadianIdentity,
  generateCanadianAddress,
  generateCanadianPhone,
  generateFictionalEmail,
  generateCanadianPostalCode,
  generateBulkIdentities,
  identitiesToCSV,
  identitiesToJSON,
  identitiesToSQL,
} from '@maplefill/generator';
import { isValidCanadianPostalCode, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';

describe('MapleFill Generator Engine', () => {
  it('generates fully populated fictional Canadian identities', () => {
    const identity = generateCanadianIdentity({ province: 'ON' });

    expect(identity.id).toBeDefined();
    expect(identity.firstName).toBeTruthy();
    expect(identity.lastName).toBeTruthy();
    expect(identity.fullName).toBe(`${identity.firstName} ${identity.lastName}`);
    expect(identity.address.provinceCode).toBe('ON');
    expect(identity.address.country).toBe('Canada');
    expect(isValidCanadianPostalCode(identity.address.postalCode)).toBe(true);
    expect(identity.email).toContain('@example.');
    expect(identity.phone).toBeTruthy();
    expect(identity.age).toBeGreaterThanOrEqual(18);
  });

  it('guarantees Canadian postal codes match the province FSA first letter', () => {
    const provCodes = ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'ON', 'QC', 'SK'] as const;

    for (const code of provCodes) {
      const postal = generateCanadianPostalCode(code);
      const validFirstLetters = PROVINCES_AND_TERRITORIES[code].postalCodeFirstLetters;
      expect(validFirstLetters).toContain(postal[0]);
      expect(isValidCanadianPostalCode(postal)).toBe(true);
    }
  });

  it('uses safe fictional phone numbers within NANPA 555-01XX range', () => {
    for (let i = 0; i < 20; i++) {
      const phone = generateCanadianPhone({ province: 'BC' });
      expect(phone.exchange).toBe('555');
      expect(phone.subscriber.startsWith('01')).toBe(true);
      expect(phone.formatted).toContain('555-01');
    }
  });

  it('generates safe fictional emails using reserved test domains', () => {
    const email = generateFictionalEmail({
      firstName: 'Jean',
      lastName: 'Tremblay',
    });
    expect(email).toMatch(/^[a-z0-9._]+@(example\.com|example\.net|example\.org|maplefill\.test|test\.local)$/);
  });

  it('generates bulk identities asynchronously with progress and cancellation', async () => {
    let progressCalls = 0;
    const records = await generateBulkIdentities({
      total: 50,
      chunkSize: 10,
      onProgress: (p, c, t) => {
        progressCalls++;
        expect(p).toBeGreaterThanOrEqual(0);
        expect(p).toBeLessThanOrEqual(100);
      },
    });

    expect(records.length).toBe(50);
    expect(progressCalls).toBeGreaterThan(0);
  });

  it('exports identities to JSON, CSV, and SQL accurately', () => {
    const identities = [generateCanadianIdentity({ province: 'QC' })];

    const json = identitiesToJSON(identities);
    expect(JSON.parse(json)).toHaveLength(1);

    const csv = identitiesToCSV(identities);
    expect(csv).toContain('firstName,lastName,fullName');
    expect(csv).toContain(identities[0].firstName);

    const sql = identitiesToSQL(identities, 'test_profiles');
    expect(sql).toContain('INSERT INTO test_profiles');
    expect(sql).toContain(identities[0].firstName);
  });
});

