export const RESERVED_TEST_DOMAINS = [
  'example.com',
  'example.net',
  'example.org',
  'maplefill.test',
  'test.local',
];

export type EmailPattern =
  | 'first.last'
  | 'first_last'
  | 'flast'
  | 'last.first'
  | 'random_user';

export interface EmailGeneratorOptions {
  firstName?: string;
  lastName?: string;
  username?: string;
  pattern?: EmailPattern;
  domain?: string;
  appendRandomDigits?: boolean;
}

function sanitizeForEmail(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics
    .replace(/[^a-z0-9]/g, '');
}

export function generateFictionalEmail(options: EmailGeneratorOptions = {}): string {
  const domain = options.domain || 'example.com';
  const appendDigits = options.appendRandomDigits !== false;
  const digits = appendDigits ? Math.floor(1000 + Math.random() * 9000).toString() : '';

  if (options.username) {
    const cleanUser = sanitizeForEmail(options.username);
    return `${cleanUser}${digits ? `.${digits}` : ''}@${domain}`;
  }

  const first = sanitizeForEmail(options.firstName || 'alex');
  const last = sanitizeForEmail(options.lastName || 'martin');
  const pattern = options.pattern || 'first.last';

  let localPart = '';
  switch (pattern) {
    case 'first_last':
      localPart = `${first}_${last}${digits}`;
      break;
    case 'flast':
      localPart = `${first[0] || 'a'}${last}${digits}`;
      break;
    case 'last.first':
      localPart = `${last}.${first}${digits}`;
      break;
    case 'random_user':
      localPart = `user${Math.floor(10000 + Math.random() * 90000)}`;
      break;
    case 'first.last':
    default:
      localPart = `${first}.${last}${digits}`;
      break;
  }

  return `${localPart}@${domain}`;
}

