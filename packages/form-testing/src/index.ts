import { DetectedField, FormTestCase } from '@maplefill/shared';
import { setNativeValue } from '@maplefill/form-filling';

export function generateTestCasesForField(field: DetectedField): FormTestCase[] {
  const cases: FormTestCase[] = [];
  const fieldName = field.name || field.id || 'field';
  const baseId = `tc_${fieldName}_`;

  // 1. Valid test value
  let validVal = 'TestVal123';
  if (field.detectedType === 'email') validVal = 'test.qa@example.com';
  else if (field.detectedType === 'phone') validVal = '(416) 555-0142';
  else if (field.detectedType === 'postalCode') validVal = 'M5V 2T6';
  else if (field.detectedType === 'firstName') validVal = 'Emma';
  else if (field.detectedType === 'lastName') validVal = 'Tremblay';
  else if (field.detectedType === 'city') validVal = 'Toronto';
  else if (field.detectedType === 'dateOfBirth') validVal = '1995-06-15';

  cases.push({
    id: `${baseId}valid`,
    fieldId: field.id,
    fieldName,
    fieldType: field.detectedType,
    scenarioType: 'valid',
    scenarioTitle: `Valid standard input for ${fieldName}`,
    inputValue: validVal,
    expectedResult: 'Field accepts value and validation passes',
    status: 'not_tested',
  });

  // 2. Empty required / optional check
  if (field.isRequired) {
    cases.push({
      id: `${baseId}empty_req`,
      fieldId: field.id,
      fieldName,
      fieldType: field.detectedType,
      scenarioType: 'empty_required',
      scenarioTitle: `Empty submission on required field`,
      inputValue: '',
      expectedResult: 'Validation flags field as required / invalid',
      status: 'not_tested',
    });
  }

  // 3. Whitespace only
  cases.push({
    id: `${baseId}whitespace`,
    fieldId: field.id,
    fieldName,
    fieldType: field.detectedType,
    scenarioType: 'whitespace_only',
    scenarioTitle: `Whitespace only padding`,
    inputValue: '    ',
    expectedResult: field.isRequired ? 'Validation rejects empty/whitespace' : 'Ignored or trimmed',
    status: 'not_tested',
  });

  // 4. Type-specific negative tests
  if (field.detectedType === 'email') {
    cases.push({
      id: `${baseId}inv_email`,
      fieldId: field.id,
      fieldName,
      fieldType: 'email',
      scenarioType: 'invalid_email',
      scenarioTitle: 'Malformed email missing @ symbol',
      inputValue: 'plainaddress_without_at_example.com',
      expectedResult: 'Email format validation failure',
      status: 'not_tested',
    });
  } else if (field.detectedType === 'postalCode') {
    cases.push({
      id: `${baseId}inv_postal`,
      fieldId: field.id,
      fieldName,
      fieldType: 'postalCode',
      scenarioType: 'invalid_postal_code',
      scenarioTitle: 'Invalid Canadian postal code character D',
      inputValue: 'D1A 1A1', // D is never valid as first letter in Canada
      expectedResult: 'Postal code validation failure',
      status: 'not_tested',
    });
  } else if (field.detectedType === 'phone') {
    cases.push({
      id: `${baseId}inv_phone`,
      fieldId: field.id,
      fieldName,
      fieldType: 'phone',
      scenarioType: 'invalid_phone',
      scenarioTitle: 'Incomplete phone number digits',
      inputValue: '416-555',
      expectedResult: 'Phone format validation failure',
      status: 'not_tested',
    });
  }

  // 5. Boundary value: extreme length
  cases.push({
    id: `${baseId}boundary_long`,
    fieldId: field.id,
    fieldName,
    fieldType: field.detectedType,
    scenarioType: 'boundary_long',
    scenarioTitle: 'Long boundary string (256 characters)',
    inputValue: 'A'.repeat(256),
    expectedResult: field.maxLength && field.maxLength < 256 ? 'Truncated or rejected by maxLength' : 'Accepted or cleanly wrapped',
    status: 'not_tested',
  });

  // 6. Unicode & French accents test (important for Canadian localization)
  cases.push({
    id: `${baseId}unicode`,
    fieldId: field.id,
    fieldName,
    fieldType: field.detectedType,
    scenarioType: 'unicode_chars',
    scenarioTitle: 'Canadian French diacritics & UTF-8 characters',
    inputValue: 'Montréal, Québec - Élise Côté 🍁',
    expectedResult: 'Accented characters preserved correctly without encoding corruption',
    status: 'not_tested',
  });

  // 7. Security injection payload simulation (safe string)
  cases.push({
    id: `${baseId}xss_sim`,
    fieldId: field.id,
    fieldName,
    fieldType: field.detectedType,
    scenarioType: 'xss_payload_string',
    scenarioTitle: 'HTML / Script tag safety handling',
    inputValue: '<script>alert("test")</script>',
    expectedResult: 'Treated as literal string text, not executed as markup',
    status: 'not_tested',
  });

  return cases;
}

export function generateTestSuiteForFields(fields: DetectedField[]): FormTestCase[] {
  const suite: FormTestCase[] = [];
  for (const field of fields) {
    suite.push(...generateTestCasesForField(field));
  }
  return suite;
}

/**
 * Executes a test case on an active DOM element and verifies browser HTML5 validation state.
 */
export function executeTestCaseOnElement(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  testCase: FormTestCase
): FormTestCase {
  setNativeValue(element, testCase.inputValue);

  // Evaluate browser checkValidity along with explicit HTML constraint checks
  let isBrowserValid = true;
  if (typeof element.checkValidity === 'function') {
    try {
      isBrowserValid = element.checkValidity();
    } catch {
      isBrowserValid = true;
    }
  }

  const val = (element.value || '').trim();
  const isRequired = element.required;

  let isValid = isBrowserValid;
  if (isRequired && val.length === 0) {
    isValid = false;
  }

  let status: 'passed' | 'failed' = 'passed';
  let actualResult = isValid ? 'Input accepted; validity check: valid' : `Validation triggered: ${(element as HTMLInputElement).validationMessage || 'Constraint violation'}`;

  // Check scenario expectations
  if (testCase.scenarioType === 'valid') {
    if (!isValid) status = 'failed';
  } else if (testCase.scenarioType === 'empty_required') {
    // For empty_required scenario, the expectation is that the field FAILS validation.
    // If isValid is false, the requirement was successfully enforced -> test case PASSES.
    // If isValid is true, the form improperly accepted empty input -> test case FAILS.
    if (isValid) {
      status = 'failed';
      actualResult = 'Expected validation error on required field, but input was accepted';
    } else {
      status = 'passed';
      actualResult = 'Required constraint properly enforced';
    }
  } else if (testCase.scenarioType === 'invalid_email' || testCase.scenarioType === 'invalid_postal_code') {
    if (isValid && (element as HTMLInputElement).type === 'email') {
      status = 'failed';
      actualResult = 'Expected rejection of invalid format, but input was accepted';
    }
  }

  return {
    ...testCase,
    actualResult,
    status,
    executionNotes: `Validated via browser DOM constraints at ${new Date().toLocaleTimeString()}`,
  };
}

export function exportTestCasesToJSON(testCases: FormTestCase[]): string {
  return JSON.stringify(testCases, null, 2);
}

export function exportTestCasesToCSV(testCases: FormTestCase[]): string {
  const headers = ['id', 'fieldName', 'fieldType', 'scenarioType', 'scenarioTitle', 'inputValue', 'expectedResult', 'actualResult', 'status'];
  const escapeCSV = (val?: string) => `"${(val || '').replace(/"/g, '""')}"`;
  const rows = testCases.map((tc) => [
    escapeCSV(tc.id),
    escapeCSV(tc.fieldName),
    escapeCSV(tc.fieldType),
    escapeCSV(tc.scenarioType),
    escapeCSV(tc.scenarioTitle),
    escapeCSV(tc.inputValue),
    escapeCSV(tc.expectedResult),
    escapeCSV(tc.actualResult),
    escapeCSV(tc.status),
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}
