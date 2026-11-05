import { CanadianProvinceCode } from '@maplefill/shared';
import { PROVINCES_AND_TERRITORIES, PROVINCE_CODES } from '@maplefill/canadian-data';

export type PhoneFormat =
  | 'national'       // (416) 555-0142
  | 'international'  // +1 416-555-0142
  | 'e164'           // +14165550142
  | 'hyphenated'     // 416-555-0142
  | 'dotted'         // 416.555.0142
  | 'plain';         // 4165550142

export interface PhoneGeneratorOptions {
  province?: CanadianProvinceCode | 'all';
  format?: PhoneFormat;
}

export function generateCanadianPhone(options: PhoneGeneratorOptions = {}): {
  raw: string;
  formatted: string;
  areaCode: string;
  exchange: string;
  subscriber: string;
  format: PhoneFormat;
} {
  let provinceCode: CanadianProvinceCode;

  if (options.province && options.province !== 'all') {
    provinceCode = options.province;
  } else {
    provinceCode = PROVINCE_CODES[Math.floor(Math.random() * PROVINCE_CODES.length)];
  }

  const prov = PROVINCES_AND_TERRITORIES[provinceCode];
  const areaCode = prov.areaCodes[Math.floor(Math.random() * prov.areaCodes.length)];

  // NANPA reserved fictional range 555-0100 to 555-0199
  const exchange = '555';
  const subscriberNum = Math.floor(100 + Math.random() * 100); // 0100 to 0199
  const subscriber = `0${subscriberNum.toString().slice(-3)}`;

  const raw = `1${areaCode}${exchange}${subscriber}`;
  const format = options.format || 'national';

  let formatted = '';
  switch (format) {
    case 'international':
      formatted = `+1 ${areaCode}-${exchange}-${subscriber}`;
      break;
    case 'e164':
      formatted = `+1${areaCode}${exchange}${subscriber}`;
      break;
    case 'hyphenated':
      formatted = `${areaCode}-${exchange}-${subscriber}`;
      break;
    case 'dotted':
      formatted = `${areaCode}.${exchange}.${subscriber}`;
      break;
    case 'plain':
      formatted = `${areaCode}${exchange}${subscriber}`;
      break;
    case 'national':
    default:
      formatted = `(${areaCode}) ${exchange}-${subscriber}`;
      break;
  }

  return {
    raw,
    formatted,
    areaCode,
    exchange,
    subscriber,
    format,
  };
}

