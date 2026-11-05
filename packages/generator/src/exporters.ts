import { CanadianIdentity, CanadianAddress } from '@maplefill/shared';

export function identitiesToJSON(identities: CanadianIdentity[]): string {
  return JSON.stringify(identities, null, 2);
}

export function identitiesToCSV(identities: CanadianIdentity[]): string {
  const headers = [
    'id',
    'firstName',
    'lastName',
    'fullName',
    'username',
    'email',
    'phoneFormatted',
    'dateOfBirth',
    'age',
    'company',
    'jobTitle',
    'addressLine1',
    'unitOrApt',
    'city',
    'provinceCode',
    'postalCode',
    'country',
  ];

  const escapeCSV = (str: string | number | undefined | null) => {
    if (str === undefined || str === null) return '""';
    const s = String(str).replace(/"/g, '""');
    return `"${s}"`;
  };

  const rows = identities.map((id) => [
    escapeCSV(id.id),
    escapeCSV(id.firstName),
    escapeCSV(id.lastName),
    escapeCSV(id.fullName),
    escapeCSV(id.username),
    escapeCSV(id.email),
    escapeCSV(id.phoneFormatted),
    escapeCSV(id.dateOfBirth),
    escapeCSV(id.age),
    escapeCSV(id.company),
    escapeCSV(id.jobTitle),
    escapeCSV(id.address.addressLine1),
    escapeCSV(id.address.unitOrApt || ''),
    escapeCSV(id.address.city),
    escapeCSV(id.address.provinceCode),
    escapeCSV(id.address.postalCode),
    escapeCSV(id.address.country),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

export function identitiesToSQL(
  identities: CanadianIdentity[],
  tableName: string = 'test_identities'
): string {
  const sanitize = (val: string | number | undefined | null) => {
    if (val === undefined || val === null) return 'NULL';
    if (typeof val === 'number') return val.toString();
    return `'${String(val).replace(/'/g, "''")}'`;
  };

  const lines = identities.map((id) => {
    return `INSERT INTO ${tableName} (id, first_name, last_name, full_name, username, email, phone, city, province_code, postal_code, company) VALUES (${sanitize(
      id.id
    )}, ${sanitize(id.firstName)}, ${sanitize(id.lastName)}, ${sanitize(id.fullName)}, ${sanitize(
      id.username
    )}, ${sanitize(id.email)}, ${sanitize(id.phoneFormatted)}, ${sanitize(
      id.address.city
    )}, ${sanitize(id.address.provinceCode)}, ${sanitize(id.address.postalCode)}, ${sanitize(
      id.company
    )});`;
  });

  return lines.join('\n');
}

export function addressesToJSON(addresses: CanadianAddress[]): string {
  return JSON.stringify(addresses, null, 2);
}

export function addressesToCSV(addresses: CanadianAddress[]): string {
  const headers = ['streetNumber', 'streetName', 'addressLine1', 'unitOrApt', 'city', 'province', 'provinceCode', 'postalCode', 'country'];
  const escapeCSV = (s: string | undefined) => `"${(s || '').replace(/"/g, '""')}"`;
  const rows = addresses.map((a) => [
    escapeCSV(a.streetNumber),
    escapeCSV(a.streetName),
    escapeCSV(a.addressLine1),
    escapeCSV(a.unitOrApt),
    escapeCSV(a.city),
    escapeCSV(a.province),
    escapeCSV(a.provinceCode),
    escapeCSV(a.postalCode),
    escapeCSV(a.country),
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

