import {
  CanadianAddress,
  CanadianProvinceCode,
} from '@maplefill/shared';
import {
  PROVINCES_AND_TERRITORIES,
  PROVINCE_CODES,
  CITIES_BY_PROVINCE,
  CANADIAN_STREET_NAMES,
  STREET_TYPES_EN,
  STREET_TYPES_FR,
  VALID_POSTAL_LETTERS,
  formatCanadianPostalCode,
} from '@maplefill/canadian-data';

function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function getRandomDigit(): string {
  return Math.floor(Math.random() * 10).toString();
}

/**
 * Generates a syntactically valid Canadian postal code matching the province's FSA letter.
 * Excludes invalid characters (D, F, I, O, Q, U).
 */
export function generateCanadianPostalCode(provinceCode: CanadianProvinceCode): string {
  const provInfo = PROVINCES_AND_TERRITORIES[provinceCode];
  const firstLetter = getRandomItem(provInfo.postalCodeFirstLetters);
  const secondChar = getRandomDigit();
  const thirdChar = getRandomItem(VALID_POSTAL_LETTERS);
  const fourthChar = getRandomDigit();
  const fifthChar = getRandomItem(VALID_POSTAL_LETTERS);
  const sixthChar = getRandomDigit();

  return `${firstLetter}${secondChar}${thirdChar} ${fourthChar}${fifthChar}${sixthChar}`;
}

export interface AddressGeneratorOptions {
  province?: CanadianProvinceCode | 'all';
  city?: string;
  includeApt?: boolean;
}

export function generateCanadianAddress(options: AddressGeneratorOptions = {}): CanadianAddress {
  let provinceCode: CanadianProvinceCode;

  if (options.province && options.province !== 'all') {
    provinceCode = options.province;
  } else {
    provinceCode = getRandomItem(PROVINCE_CODES);
  }

  const provInfo = PROVINCES_AND_TERRITORIES[provinceCode];
  const cities = CITIES_BY_PROVINCE[provinceCode] || [provInfo.capital];
  const city = options.city && cities.includes(options.city) ? options.city : getRandomItem(cities);

  const streetNumber = Math.floor(10 + Math.random() * 8990).toString();
  const streetName = getRandomItem(CANADIAN_STREET_NAMES);
  const isQuebec = provinceCode === 'QC';
  const streetType = isQuebec ? getRandomItem(STREET_TYPES_FR) : getRandomItem(STREET_TYPES_EN);

  let addressLine1: string;
  if (isQuebec) {
    // In French format: 1234 Rue Saint-Denis
    addressLine1 = `${streetNumber} ${streetType} ${streetName}`;
  } else {
    // English format: 1234 Maple Street
    addressLine1 = `${streetNumber} ${streetName} ${streetType}`;
  }

  // Optional unit/apt: 30% chance or if explicitly requested
  let unitOrApt: string | undefined = undefined;
  const hasApt = options.includeApt !== undefined ? options.includeApt : Math.random() < 0.35;
  if (hasApt) {
    const aptNumber = Math.floor(101 + Math.random() * 890);
    const prefixes = isQuebec ? ['App.', 'Bureau', 'Unité'] : ['Apt', 'Suite', 'Unit'];
    unitOrApt = `${getRandomItem(prefixes)} ${aptNumber}`;
  }

  const addressLine2 = unitOrApt;
  const postalCode = generateCanadianPostalCode(provinceCode);

  const formattedAddress = [
    unitOrApt ? `${addressLine1}, ${unitOrApt}` : addressLine1,
    `${city}, ${provinceCode} ${postalCode}`,
    'Canada',
  ].join('\n');

  return {
    streetNumber,
    streetName,
    streetType,
    unitOrApt,
    addressLine1,
    addressLine2,
    city,
    province: provInfo.name,
    provinceCode,
    postalCode,
    country: 'Canada',
    formattedAddress,
  };
}

