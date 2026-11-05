import { z } from 'zod';

export type CanadianProvinceCode =
  | 'AB'
  | 'BC'
  | 'MB'
  | 'NB'
  | 'NL'
  | 'NS'
  | 'NT'
  | 'NU'
  | 'ON'
  | 'PE'
  | 'QC'
  | 'SK'
  | 'YT';

export interface ProvinceInfo {
  code: CanadianProvinceCode;
  name: string;
  nameFr: string;
  capital: string;
  largestCity: string;
  postalCodeFirstLetters: string[];
  areaCodes: string[];
  timezones: string[];
  isTerritory?: boolean;
}

export interface CanadianAddress {
  streetNumber: string;
  streetName: string;
  streetType: string;
  unitOrApt?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  provinceCode: CanadianProvinceCode;
  postalCode: string;
  country: 'Canada';
  formattedAddress: string;
}

export type GenderOption = 'all' | 'female' | 'male' | 'neutral';

export interface CanadianIdentity {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  fullName: string;
  username: string;
  displayName: string;
  email: string;
  phone: string;
  phoneFormatted: string;
  gender: 'female' | 'male' | 'neutral';
  dateOfBirth: string; // YYYY-MM-DD
  age: number;
  company: string;
  jobTitle: string;
  website: string;
  address: CanadianAddress;
  avatarUrl: string;
  bio?: string;
  sinMasked?: string; // e.g. 046-458-XXX fictional test SIN
  isLocked?: Record<string, boolean>;
}

export type FieldDetectionType =
  | 'firstName'
  | 'lastName'
  | 'fullName'
  | 'email'
  | 'phone'
  | 'addressLine1'
  | 'addressLine2'
  | 'city'
  | 'province'
  | 'postalCode'
  | 'country'
  | 'username'
  | 'company'
  | 'jobTitle'
  | 'dateOfBirth'
  | 'password'
  | 'website'
  | 'comments'
  | 'terms'
  | 'description'
  | 'topics';

export interface DetectedField {
  id: string;
  formId?: string;
  name: string;
  elementId: string;
  selector: string;
  detectedType: FieldDetectionType | 'unknown';
  confidence: number; // 0 to 100
  label: string;
  placeholder: string;
  isRequired: boolean;
  isReadOnly: boolean;
  isDisabled: boolean;
  tagName: string;
  inputType: string;
  autocomplete?: string;
  pattern?: string;
  minLength?: number;
  maxLength?: number;
  options?: { value: string; label: string }[];
  currentValue?: string;
}

export interface FormInspectionReport {
  id: string;
  url: string;
  timestamp: number;
  totalForms: number;
  totalFields: number;
  requiredFields: number;
  optionalFields: number;
  fieldTypesSummary: Record<string, number>;
  accessibilityIssues: {
    fieldId: string;
    fieldName: string;
    issueType: 'missing-label' | 'missing-autocomplete' | 'unlabeled-required' | 'contrast-ambiguity';
    severity: 'warning' | 'error' | 'info';
    message: string;
  }[];
  fields: DetectedField[];
}

export type TestScenarioType =
  | 'valid'
  | 'empty_required'
  | 'empty_optional'
  | 'invalid_email'
  | 'invalid_phone'
  | 'invalid_postal_code'
  | 'min_length'
  | 'max_length'
  | 'boundary_short'
  | 'boundary_long'
  | 'special_chars'
  | 'unicode_chars'
  | 'sql_injection_string'
  | 'xss_payload_string'
  | 'whitespace_only'
  | 'future_date'
  | 'past_date';

export type TestCaseStatus = 'not_tested' | 'passed' | 'failed' | 'skipped';

export interface FormTestCase {
  id: string;
  fieldId: string;
  fieldName: string;
  fieldType: FieldDetectionType | 'unknown';
  scenarioType: TestScenarioType;
  scenarioTitle: string;
  inputValue: string;
  expectedResult: string;
  actualResult?: string;
  status: TestCaseStatus;
  executionNotes?: string;
}

export interface ProfileTemplate {
  id: string;
  name: string;
  description: string;
  category: 'business' | 'consumer' | 'testing' | 'custom';
  provincePreference?: CanadianProvinceCode | 'random';
  ageRange?: [number, number];
  fields: FieldDetectionType[];
  isCustom?: boolean;
}

export interface WebsiteProfile {
  id: string;
  domain: string;
  profileName: string;
  provinceCode: CanadianProvinceCode;
  customFieldValues: Record<string, string>;
  lastUsed: number;
  createdAt: number;
}

export interface ClipboardItem {
  id: string;
  timestamp: number;
  type: 'profile' | 'address' | 'field' | 'api' | 'db_seed';
  label: string;
  value: string;
  isPinned: boolean;
  metadata?: Record<string, unknown>;
}

export interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  defaultProvince: CanadianProvinceCode | 'all';
  defaultLocale: 'en' | 'fr';
  defaultProfileCount: number;
  defaultExportFormat: 'json' | 'csv' | 'sql' | 'tsv';
  clipboardHistoryEnabled: boolean;
  autoCopyOnGenerate: boolean;
  safeTestSinEnabled: boolean;
  enableKeyboardShortcuts: boolean;
  anonymizeInPrivacyMode: boolean;
}

export const ProvinceInfoSchema = z.object({
  code: z.enum([
    'AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'
  ]),
  name: z.string(),
  nameFr: z.string(),
  capital: z.string(),
  largestCity: z.string(),
  postalCodeFirstLetters: z.array(z.string()),
  areaCodes: z.array(z.string()),
  timezones: z.array(z.string()),
  isTerritory: z.boolean().optional()
});

