import { CanadianProvinceCode, ProvinceInfo } from '@maplefill/shared';

export const PROVINCES_AND_TERRITORIES: Record<CanadianProvinceCode, ProvinceInfo> = {
  AB: {
    code: 'AB',
    name: 'Alberta',
    nameFr: 'Alberta',
    capital: 'Edmonton',
    largestCity: 'Calgary',
    postalCodeFirstLetters: ['T'],
    areaCodes: ['403', '587', '780', '825'],
    timezones: ['America/Edmonton'],
    isTerritory: false,
  },
  BC: {
    code: 'BC',
    name: 'British Columbia',
    nameFr: 'Colombie-Britannique',
    capital: 'Victoria',
    largestCity: 'Vancouver',
    postalCodeFirstLetters: ['V'],
    areaCodes: ['604', '778', '250', '236', '672'],
    timezones: ['America/Vancouver'],
    isTerritory: false,
  },
  MB: {
    code: 'MB',
    name: 'Manitoba',
    nameFr: 'Manitoba',
    capital: 'Winnipeg',
    largestCity: 'Winnipeg',
    postalCodeFirstLetters: ['R'],
    areaCodes: ['204', '431'],
    timezones: ['America/Winnipeg'],
    isTerritory: false,
  },
  NB: {
    code: 'NB',
    name: 'New Brunswick',
    nameFr: 'Nouveau-Brunswick',
    capital: 'Fredericton',
    largestCity: 'Moncton',
    postalCodeFirstLetters: ['E'],
    areaCodes: ['506'],
    timezones: ['America/Moncton'],
    isTerritory: false,
  },
  NL: {
    code: 'NL',
    name: 'Newfoundland and Labrador',
    nameFr: 'Terre-Neuve-et-Labrador',
    capital: "St. John's",
    largestCity: "St. John's",
    postalCodeFirstLetters: ['A'],
    areaCodes: ['709'],
    timezones: ['America/St_Johns'],
    isTerritory: false,
  },
  NS: {
    code: 'NS',
    name: 'Nova Scotia',
    nameFr: 'Nouvelle-Écosse',
    capital: 'Halifax',
    largestCity: 'Halifax',
    postalCodeFirstLetters: ['B'],
    areaCodes: ['902', '782'],
    timezones: ['America/Halifax'],
    isTerritory: false,
  },
  NT: {
    code: 'NT',
    name: 'Northwest Territories',
    nameFr: 'Territoires du Nord-Ouest',
    capital: 'Yellowknife',
    largestCity: 'Yellowknife',
    postalCodeFirstLetters: ['X'],
    areaCodes: ['867'],
    timezones: ['America/Yellowknife'],
    isTerritory: true,
  },
  NU: {
    code: 'NU',
    name: 'Nunavut',
    nameFr: 'Nunavut',
    capital: 'Iqaluit',
    largestCity: 'Iqaluit',
    postalCodeFirstLetters: ['X'],
    areaCodes: ['867'],
    timezones: ['America/Iqaluit'],
    isTerritory: true,
  },
  ON: {
    code: 'ON',
    name: 'Ontario',
    nameFr: 'Ontario',
    capital: 'Toronto',
    largestCity: 'Toronto',
    postalCodeFirstLetters: ['K', 'L', 'M', 'N', 'P'],
    areaCodes: ['416', '647', '437', '905', '289', '365', '613', '343', '705', '249', '519', '226', '548'],
    timezones: ['America/Toronto'],
    isTerritory: false,
  },
  PE: {
    code: 'PE',
    name: 'Prince Edward Island',
    nameFr: 'Île-du-Prince-Édouard',
    capital: 'Charlottetown',
    largestCity: 'Charlottetown',
    postalCodeFirstLetters: ['C'],
    areaCodes: ['902', '782'],
    timezones: ['America/Halifax'],
    isTerritory: false,
  },
  QC: {
    code: 'QC',
    name: 'Quebec',
    nameFr: 'Québec',
    capital: 'Quebec City',
    largestCity: 'Montreal',
    postalCodeFirstLetters: ['G', 'H', 'J'],
    areaCodes: ['514', '438', '450', '579', '418', '581', '819', '873'],
    timezones: ['America/Montreal'],
    isTerritory: false,
  },
  SK: {
    code: 'SK',
    name: 'Saskatchewan',
    nameFr: 'Saskatchewan',
    capital: 'Regina',
    largestCity: 'Saskatoon',
    postalCodeFirstLetters: ['S'],
    areaCodes: ['306', '639'],
    timezones: ['America/Regina'],
    isTerritory: false,
  },
  YT: {
    code: 'YT',
    name: 'Yukon',
    nameFr: 'Yukon',
    capital: 'Whitehorse',
    largestCity: 'Whitehorse',
    postalCodeFirstLetters: ['Y'],
    areaCodes: ['867'],
    timezones: ['America/Whitehorse'],
    isTerritory: true,
  },
};

export const PROVINCE_CODES = Object.keys(PROVINCES_AND_TERRITORIES) as CanadianProvinceCode[];

export const CITIES_BY_PROVINCE: Record<CanadianProvinceCode, string[]> = {
  AB: ['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge', 'St. Albert', 'Medicine Hat', 'Grande Prairie', 'Airdrie', 'Banff', 'Canmore', 'Fort McMurray'],
  BC: ['Vancouver', 'Victoria', 'Surrey', 'Burnaby', 'Richmond', 'Kelowna', 'Nanaimo', 'Kamloops', 'Prince George', 'Abbotsford', 'Coquitlam', 'North Vancouver', 'Whistler'],
  MB: ['Winnipeg', 'Brandon', 'Steinbach', 'Thompson', 'Portage la Prairie', 'Winkler', 'Selkirk', 'Dauphin', 'Flin Flon'],
  NB: ['Moncton', 'Saint John', 'Fredericton', 'Dieppe', 'Miramichi', 'Bathurst', 'Edmundston', 'Campbellton'],
  NL: ["St. John's", 'Conception Bay South', 'Mount Pearl', 'Corner Brook', 'Paradise', 'Grand Falls-Windsor', 'Gander'],
  NS: ['Halifax', 'Dartmouth', 'Sydney', 'Truro', 'New Glasgow', 'Glace Bay', 'Kentville', 'Amherst', 'Bridgewater'],
  NT: ['Yellowknife', 'Hay River', 'Inuvik', 'Fort Smith', 'Behchokò', 'Norman Wells'],
  NU: ['Iqaluit', 'Rankin Inlet', 'Arviat', 'Baker Lake', 'Cambridge Bay', 'Igloolik'],
  ON: ['Toronto', 'Ottawa', 'Mississauga', 'Brampton', 'Hamilton', 'London', 'Markham', 'Vaughan', 'Kitchener', 'Windsor', 'Burlington', 'Sudbury', 'Oshawa', 'Barrie', 'Kingston', 'Guelph', 'Waterloo', 'Thunder Bay'],
  PE: ['Charlottetown', 'Summerside', 'Stratford', 'Cornwall', 'Montague', 'Kensington'],
  QC: ['Montreal', 'Quebec City', 'Laval', 'Gatineau', 'Longueuil', 'Sherbrooke', 'Saguenay', 'Lévis', 'Trois-Rivières', 'Terrebonne', 'Saint-Jean-sur-Richelieu'],
  SK: ['Saskatoon', 'Regina', 'Prince Albert', 'Moose Jaw', 'Swift Current', 'Yorkton', 'North Battleford', 'Estevan', 'Weyburn'],
  YT: ['Whitehorse', 'Dawson City', 'Watson Lake', 'Haines Junction', 'Carmacks'],
};

export const CANADIAN_STREET_NAMES = [
  'Maple', 'Birch', 'Cedar', 'Pine', 'Elm', 'Oak', 'Spruce', 'Willow', 'Poplar',
  'King', 'Queen', 'Princess', 'Prince', 'Wellington', 'Victoria', 'Albert', 'George',
  'Laurier', 'Macdonald', 'Trudeau', 'Pearson', 'Cartier', 'Champlain', 'Frontenac',
  'Yonge', 'Bay', 'Bloor', 'Dundas', 'Robson', 'Granville', 'Jasper', 'Whyte', 'Portage',
  'Sainte-Catherine', 'Saint-Denis', 'Mont-Royal', 'René-Lévesque', 'Sherbrooke',
  'Confederation', 'Centennial', 'Heritage', 'Pioneer', 'Highland', 'River', 'Lakeview',
  'Meadow', 'Forest', 'Sunnybrook', 'Parkview', 'Sunset', 'Fairview', 'Riverside'
];

export const STREET_TYPES_EN = [
  'Street', 'Avenue', 'Boulevard', 'Drive', 'Crescent', 'Road', 'Way', 'Court',
  'Place', 'Lane', 'Circle', 'Gate', 'Terrace', 'Trail'
];

export const STREET_TYPES_FR = [
  'Rue', 'Avenue', 'Boulevard', 'Chemin', 'Croissant', 'Montée', 'Allée', 'Place'
];

// Valid letters for Canadian postal codes (Letters D, F, I, O, Q, U are excluded)
export const VALID_POSTAL_LETTERS = [
  'A', 'B', 'C', 'E', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z'
];

/**
 * Validates a Canadian postal code format (A1A 1A1 or A1A1A1).
 * Letters D, F, I, O, Q, U are not used anywhere in Canadian postal codes.
 * First letter must be a valid FSA letter.
 */
export function isValidCanadianPostalCode(postalCode: string): boolean {
  if (!postalCode) return false;
  const clean = postalCode.trim().toUpperCase().replace(/\s+/g, '');
  if (clean.length !== 6) return false;

  const validRegex = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\d[ABCEGHJ-NPRSTV-Z]\d$/;
  return validRegex.test(clean);
}

/**
 * Formats a 6-character Canadian postal code into standard "A1A 1A1" representation.
 */
export function formatCanadianPostalCode(code: string): string {
  const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (clean.length === 6) {
    return `${clean.slice(0, 3)} ${clean.slice(3)}`;
  }
  return code;
}

/**
 * Returns whether a given area code is recognized in Canada.
 */
export function isCanadianAreaCode(areaCode: string): boolean {
  for (const prov of Object.values(PROVINCES_AND_TERRITORIES)) {
    if (prov.areaCodes.includes(areaCode)) {
      return true;
    }
  }
  return false;
}

