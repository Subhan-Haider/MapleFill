import {
  CanadianIdentity,
  CanadianProvinceCode,
  GenderOption,
} from '@maplefill/shared';
import {
  FEMALE_FIRST_NAMES,
  MALE_FIRST_NAMES,
  NEUTRAL_FIRST_NAMES,
  LAST_NAMES,
  CANADIAN_COMPANIES,
  JOB_TITLES,
} from './names';
import { generateCanadianAddress } from './address-generator';
import { generateCanadianPhone, PhoneFormat } from './phone-generator';
import { generateFictionalEmail, EmailPattern } from './email-generator';

function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function generateStableId(): string {
  return 'mf_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36).slice(-4);
}

export interface IdentityGeneratorOptions {
  gender?: GenderOption;
  province?: CanadianProvinceCode | 'all';
  city?: string;
  minAge?: number;
  maxAge?: number;
  emailPattern?: EmailPattern;
  emailDomain?: string;
  phoneFormat?: PhoneFormat;
  lockedFields?: Partial<CanadianIdentity>;
}

export function generateCanadianIdentity(options: IdentityGeneratorOptions = {}): CanadianIdentity {
  const existing = options.lockedFields;

  // 1. Gender & First Name
  let gender: 'female' | 'male' | 'neutral';
  let firstName: string;
  let middleName: string;

  if (existing?.gender && existing.firstName) {
    gender = existing.gender;
    firstName = existing.firstName;
    middleName = existing.middleName || getRandomItem(NEUTRAL_FIRST_NAMES);
  } else {
    const selectedGender = options.gender || 'all';
    if (selectedGender === 'female') {
      gender = 'female';
      firstName = getRandomItem(FEMALE_FIRST_NAMES);
      middleName = getRandomItem(FEMALE_FIRST_NAMES);
    } else if (selectedGender === 'male') {
      gender = 'male';
      firstName = getRandomItem(MALE_FIRST_NAMES);
      middleName = getRandomItem(MALE_FIRST_NAMES);
    } else if (selectedGender === 'neutral') {
      gender = 'neutral';
      firstName = getRandomItem(NEUTRAL_FIRST_NAMES);
      middleName = getRandomItem(NEUTRAL_FIRST_NAMES);
    } else {
      const choice = Math.random();
      if (choice < 0.45) {
        gender = 'female';
        firstName = getRandomItem(FEMALE_FIRST_NAMES);
        middleName = getRandomItem(FEMALE_FIRST_NAMES);
      } else if (choice < 0.9) {
        gender = 'male';
        firstName = getRandomItem(MALE_FIRST_NAMES);
        middleName = getRandomItem(MALE_FIRST_NAMES);
      } else {
        gender = 'neutral';
        firstName = getRandomItem(NEUTRAL_FIRST_NAMES);
        middleName = getRandomItem(NEUTRAL_FIRST_NAMES);
      }
    }
  }

  // 2. Last Name & Full Name
  const lastName = existing?.lastName || getRandomItem(LAST_NAMES);
  const fullName = existing?.fullName || `${firstName} ${lastName}`;

  // 3. Username & Display Name
  const cleanFirst = firstName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const cleanLast = lastName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const usernameSuffix = Math.floor(10 + Math.random() * 89);
  const username = existing?.username || `${cleanFirst}.${cleanLast}${usernameSuffix}`;
  const displayName = existing?.displayName || `${firstName} ${lastName[0]}.`;

  // 4. Age & Date of Birth
  const minAge = options.minAge ?? 22;
  const maxAge = options.maxAge ?? 62;
  const age = existing?.age || Math.floor(minAge + Math.random() * (maxAge - minAge + 1));

  let dateOfBirth = existing?.dateOfBirth;
  if (!dateOfBirth) {
    const now = new Date();
    const birthYear = now.getFullYear() - age;
    const birthMonth = Math.floor(1 + Math.random() * 12).toString().padStart(2, '0');
    const birthDay = Math.floor(1 + Math.random() * 28).toString().padStart(2, '0');
    dateOfBirth = `${birthYear}-${birthMonth}-${birthDay}`;
  }

  // 5. Address
  const address = existing?.address || generateCanadianAddress({
    province: options.province,
    city: options.city,
  });

  // 6. Phone
  const phoneObj = existing?.phone && existing?.phoneFormatted
    ? { raw: existing.phone, formatted: existing.phoneFormatted }
    : generateCanadianPhone({
        province: address.provinceCode,
        format: options.phoneFormat || 'national',
      });

  // 7. Email
  const email = existing?.email || generateFictionalEmail({
    firstName,
    lastName,
    pattern: options.emailPattern,
    domain: options.emailDomain,
  });

  // 8. Company, Job, Website
  const company = existing?.company || getRandomItem(CANADIAN_COMPANIES);
  const jobTitle = existing?.jobTitle || getRandomItem(JOB_TITLES);
  const companySlug = company.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 10);
  const website = existing?.website || `https://www.${companySlug}.example.ca`;

  // 9. Fictional Safe SIN (Using 046-XXX-XXX which is reserved for tests/fictional documentation)
  const sinSuffix = Math.floor(100 + Math.random() * 899).toString();
  const sinMasked = existing?.sinMasked || `046-458-${sinSuffix}`;

  // 10. Avatar URL (Safe SVG dicebear avatar or identifiable avatar seed)
  const avatarUrl = existing?.avatarUrl || `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(username)}`;

  return {
    id: existing?.id || generateStableId(),
    firstName,
    middleName,
    lastName,
    fullName,
    username,
    displayName,
    email,
    phone: phoneObj.raw,
    phoneFormatted: phoneObj.formatted,
    gender,
    dateOfBirth,
    age,
    company,
    jobTitle,
    website,
    address,
    avatarUrl,
    sinMasked,
    bio: `Fictional test profile for Canadian QA automation & form testing. Based in ${address.city}, ${address.provinceCode}.`,
    isLocked: existing?.isLocked || {},
  };
}

