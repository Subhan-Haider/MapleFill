import { describe, it, expect, beforeEach } from 'vitest';
import { detectFieldType, scanDomForFields } from '@maplefill/form-detection';
import { setNativeValue, fillFormWithIdentity, getValueForFieldType } from '@maplefill/form-filling';
import { generateTestSuiteForFields, executeTestCaseOnElement } from '@maplefill/form-testing';
import { generateCanadianIdentity } from '@maplefill/generator';

describe('Form Detection & Filling Engine', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.innerHTML = '';
    document.body.appendChild(container);
  });

  it('detects fields with high confidence from HTML attributes and autocomplete', () => {
    const res1 = detectFieldType({
      id: 'user_email',
      name: 'email',
      tagName: 'INPUT',
      inputType: 'email',
    });
    expect(res1.type).toBe('email');
    expect(res1.confidence).toBeGreaterThanOrEqual(95);

    const res2 = detectFieldType({
      id: 'fsa_postal',
      name: 'postalCode',
      autocomplete: 'postal-code',
      tagName: 'INPUT',
    });
    expect(res2.type).toBe('postalCode');
    expect(res2.confidence).toBeGreaterThanOrEqual(90);

    const res3 = detectFieldType({
      id: 'first_name',
      label: 'First Name / Prénom',
      tagName: 'INPUT',
    });
    expect(res3.type).toBe('firstName');

    // Test "Full name" placeholder without explicit label or name
    const resFullName = detectFieldType({
      id: '',
      tagName: 'INPUT',
      inputType: 'text',
      placeholder: 'Full name',
    });
    expect(resFullName.type).toBe('fullName');
    expect(resFullName.confidence).toBeGreaterThanOrEqual(75);
  });

  it('correctly detects and fills forms having only Full name placeholder', () => {
    container.innerHTML = `
      <form id="signup-form">
        <input type="text" placeholder="Full name" />
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
      </form>
    `;

    const identity = generateCanadianIdentity();
    const result = fillFormWithIdentity(container, identity);

    const nameInput = container.querySelector('input[placeholder="Full name"]') as HTMLInputElement;
    const emailInput = container.querySelector('input[placeholder="Email address"]') as HTMLInputElement;

    expect(result.totalFilled).toBe(3);
    expect(nameInput.value).toBe(identity.fullName);
    expect(emailInput.value).toBe(identity.email);
  });

  it('scans DOM and extracts structured inspection reports', () => {
    container.innerHTML = `
      <form id="checkout-form">
        <label for="fname">First Name</label>
        <input id="fname" name="firstName" required />

        <label for="femail">Email Address</label>
        <input id="femail" name="email" type="email" autocomplete="email" required />

        <label for="fpostal">Postal Code</label>
        <input id="fpostal" name="postalCode" autocomplete="postal-code" />
      </form>
    `;

    const report = scanDomForFields(container);
    expect(report.totalFields).toBe(3);
    expect(report.requiredFields).toBe(2);
    expect(report.optionalFields).toBe(1);
    expect(report.fields.some((f) => f.detectedType === 'email')).toBe(true);
    expect(report.fields.some((f) => f.detectedType === 'postalCode')).toBe(true);
  });

  it('fills inputs safely and dispatches synthetic input and change events', () => {
    container.innerHTML = `
      <form id="test-form">
        <input id="firstName" name="firstName" />
        <input id="email" name="email" type="email" />
        <input id="postalCode" name="postalCode" />
      </form>
    `;

    const identity = generateCanadianIdentity({ province: 'ON' });
    let inputFired = false;
    let changeFired = false;

    const emailInput = container.querySelector('#email') as HTMLInputElement;
    emailInput.addEventListener('input', () => { inputFired = true; });
    emailInput.addEventListener('change', () => { changeFired = true; });

    const fillRes = fillFormWithIdentity(container, identity);

    expect(fillRes.totalFilled).toBe(3);
    expect(emailInput.value).toBe(identity.email);
    expect(inputFired).toBe(true);
    expect(changeFired).toBe(true);
  });

  it('generates and executes validation test cases against DOM fields', () => {
    container.innerHTML = `
      <input id="emailField" name="email" type="email" required />
    `;
    const emailField = container.querySelector('#emailField') as HTMLInputElement;

    const report = scanDomForFields(container);
    const testCases = generateTestSuiteForFields(report.fields);
    expect(testCases.length).toBeGreaterThanOrEqual(4);

    const validCase = testCases.find((tc) => tc.scenarioType === 'valid')!;
    const executedValid = executeTestCaseOnElement(emailField, validCase);
    expect(executedValid.status).toBe('passed');

    const emptyCase = testCases.find((tc) => tc.scenarioType === 'empty_required')!;
    const executedEmpty = executeTestCaseOnElement(emailField, emptyCase);
    expect(executedEmpty.status).toBe('passed');
    expect(executedEmpty.actualResult).toContain('Required constraint properly enforced');
  });

  it('detects and fills repository detail forms like GitHub modal (Description, Website, Topics)', () => {
    container.innerHTML = `
      <div class="modal">
        <div class="form-group">
          <label>Description</label>
          <input type="text" placeholder="Short description of this repository" />
        </div>
        <div class="form-group">
          <label>Website</label>
          <input type="text" placeholder="Enter a valid URL" />
        </div>
        <div class="form-group">
          <label>Topics</label>
          <input type="text" placeholder="Add topics" />
        </div>
      </div>
    `;

    const identity = generateCanadianIdentity();
    const result = fillFormWithIdentity(container, identity);

    const descInput = container.querySelector('input[placeholder="Short description of this repository"]') as HTMLInputElement;
    const websiteInput = container.querySelector('input[placeholder="Enter a valid URL"]') as HTMLInputElement;
    const topicsInput = container.querySelector('input[placeholder="Add topics"]') as HTMLInputElement;

    expect(result.totalFilled).toBe(3);
    expect(descInput.value.length).toBeGreaterThan(5);
    expect(websiteInput.value).toBe(identity.website);
    expect(topicsInput.value).toContain('canada');
  });
});
