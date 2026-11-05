import { DetectedField, FieldDetectionType, FormInspectionReport } from '@maplefill/shared';

interface KeywordRule {
  type: FieldDetectionType;
  keywords: string[];
  autocompleteMatches: string[];
  exactMatches: string[];
}

const DETECTION_RULES: KeywordRule[] = [
  {
    type: 'firstName',
    keywords: ['first', 'fname', 'given', 'forename', 'prenom', 'prénom', 'firstname'],
    autocompleteMatches: ['given-name', 'fname'],
    exactMatches: ['firstname', 'first_name', 'fname', 'first-name', 'givenname', 'prenom'],
  },
  {
    type: 'lastName',
    keywords: ['last', 'lname', 'surname', 'family', 'nom de famille', 'lastname'],
    autocompleteMatches: ['family-name', 'lname'],
    exactMatches: ['lastname', 'last_name', 'lname', 'last-name', 'surname', 'familyname'],
  },
  {
    type: 'fullName',
    keywords: ['fullname', 'full name', 'name', 'nom complet', 'your name', 'contact name'],
    autocompleteMatches: ['name'],
    exactMatches: ['name', 'fullname', 'full_name', 'contact_name', 'your_name'],
  },
  {
    type: 'email',
    keywords: ['email', 'e-mail', 'courriel', 'mail', 'email address'],
    autocompleteMatches: ['email'],
    exactMatches: ['email', 'user_email', 'email_address', 'courriel', 'electronic_mail'],
  },
  {
    type: 'phone',
    keywords: ['phone', 'tel', 'telephone', 'mobile', 'cell', 'cellular', 'téléphone', 'contact number'],
    autocompleteMatches: ['tel', 'tel-national', 'tel-country-code', 'mobile'],
    exactMatches: ['phone', 'tel', 'telephone', 'cellphone', 'mobile_phone', 'phone_number'],
  },
  {
    type: 'addressLine1',
    keywords: ['address', 'street', 'addr1', 'address1', 'adresse', 'street address', 'address line 1'],
    autocompleteMatches: ['address-line1', 'street-address'],
    exactMatches: ['address1', 'address_1', 'street', 'address_line_1', 'address-line-1', 'street_address'],
  },
  {
    type: 'addressLine2',
    keywords: ['address2', 'addr2', 'apt', 'suite', 'unit', 'apartment', 'bureau', 'app', 'address line 2'],
    autocompleteMatches: ['address-line2'],
    exactMatches: ['address2', 'address_2', 'suite', 'apt', 'unit', 'address_line_2', 'address-line-2'],
  },
  {
    type: 'city',
    keywords: ['city', 'town', 'ville', 'municipality', 'locality'],
    autocompleteMatches: ['address-level2'],
    exactMatches: ['city', 'town', 'ville', 'locality'],
  },
  {
    type: 'province',
    keywords: ['province', 'territory', 'state', 'region', 'provinces', 'territoire'],
    autocompleteMatches: ['address-level1'],
    exactMatches: ['province', 'state', 'territory', 'province_code', 'prov_state', 'region'],
  },
  {
    type: 'postalCode',
    keywords: ['postal', 'zip', 'postcode', 'code postal', 'postal code', 'zipcode', 'fsa'],
    autocompleteMatches: ['postal-code'],
    exactMatches: ['postal_code', 'postalcode', 'zip', 'zipcode', 'post_code', 'postal'],
  },
  {
    type: 'country',
    keywords: ['country', 'pays', 'nation'],
    autocompleteMatches: ['country', 'country-name'],
    exactMatches: ['country', 'pays', 'country_code', 'nation'],
  },
  {
    type: 'username',
    keywords: ['username', 'user', 'login', 'pseudo', 'identifiant'],
    autocompleteMatches: ['username'],
    exactMatches: ['username', 'user_name', 'login', 'user_login', 'nickname'],
  },
  {
    type: 'company',
    keywords: ['company', 'organization', 'business', 'enterprise', 'organisation', 'entreprise', 'employer'],
    autocompleteMatches: ['organization'],
    exactMatches: ['company', 'organization', 'org', 'company_name', 'business_name'],
  },
  {
    type: 'jobTitle',
    keywords: ['title', 'job', 'position', 'role', 'occupation', 'profession', 'titre'],
    autocompleteMatches: ['organization-title'],
    exactMatches: ['job_title', 'jobtitle', 'title', 'position', 'role'],
  },
  {
    type: 'dateOfBirth',
    keywords: ['birth', 'dob', 'birthday', 'naissance', 'date of birth'],
    autocompleteMatches: ['bday', 'bday-day', 'bday-month', 'bday-year'],
    exactMatches: ['dob', 'date_of_birth', 'birthdate', 'bday', 'birthday'],
  },
  {
    type: 'password',
    keywords: ['password', 'pass', 'mot de passe', 'pwd'],
    autocompleteMatches: ['current-password', 'new-password'],
    exactMatches: ['password', 'pwd', 'pass', 'user_password'],
  },
  {
    type: 'website',
    keywords: ['website', 'url', 'site', 'web', 'homepage', 'valid url', 'enter a valid url', 'link', 'git', 'repo url'],
    autocompleteMatches: ['url'],
    exactMatches: ['website', 'url', 'homepage', 'web_address', 'repo_website', 'project_url'],
  },
  {
    type: 'description',
    keywords: ['description', 'desc', 'short description', 'short description of this repository', 'about', 'summary', 'overview', 'bio', 'repository description'],
    autocompleteMatches: [],
    exactMatches: ['description', 'desc', 'repo_description', 'repository_description', 'short_description', 'about', 'bio', 'summary'],
  },
  {
    type: 'topics',
    keywords: ['topic', 'topics', 'add topics', 'tags', 'tag', 'keywords', 'labels', 'categories'],
    autocompleteMatches: [],
    exactMatches: ['topics', 'topic', 'tags', 'tag', 'repo_topics', 'keywords'],
  },
  {
    type: 'comments',
    keywords: ['comment', 'message', 'note', 'feedback', 'details', 'remarks'],
    autocompleteMatches: [],
    exactMatches: ['comment', 'comments', 'message', 'notes', 'feedback'],
  },
  {
    type: 'terms',
    keywords: ['agree', 'terms', 'privacy', 'condition', 'consent', 'newsletter'],
    autocompleteMatches: [],
    exactMatches: ['terms', 'agree', 'conditions', 'accept', 'privacy_consent'],
  },
];

export interface FieldRawContext {
  id: string;
  name?: string;
  elementId?: string;
  tagName: string;
  inputType?: string;
  placeholder?: string;
  label?: string;
  autocomplete?: string;
  pattern?: string;
  ariaLabel?: string;
  isRequired?: boolean;
  isReadOnly?: boolean;
  isDisabled?: boolean;
  options?: { value: string; label: string }[];
  currentValue?: string;
  selector?: string;
}

/**
 * Evaluates the candidate field context and produces the detected type and confidence (0-100%).
 */
export function detectFieldType(context: FieldRawContext): {
  type: FieldDetectionType | 'unknown';
  confidence: number;
} {
  const inputType = (context.inputType || '').toLowerCase();
  const autocomplete = (context.autocomplete || '').toLowerCase().trim();
  const name = (context.name || '').toLowerCase().replace(/[^a-z0-9_]/g, '');
  const elementId = (context.elementId || '').toLowerCase().replace(/[^a-z0-9_]/g, '');
  const placeholder = (context.placeholder || '').toLowerCase().trim();
  const label = (context.label || '').toLowerCase().trim();
  const ariaLabel = (context.ariaLabel || '').toLowerCase().trim();

  // Combine text clues
  const combinedText = `${name} ${elementId} ${placeholder} ${label} ${ariaLabel}`.toLowerCase();

  // 1. Direct input type clues
  if (inputType === 'email') {
    return { type: 'email', confidence: 98 };
  }
  if (inputType === 'password') {
    return { type: 'password', confidence: 99 };
  }
  if (inputType === 'tel') {
    return { type: 'phone', confidence: 95 };
  }
  if (inputType === 'url') {
    return { type: 'website', confidence: 92 };
  }

  // 2. Autocomplete matching (Standard HTML5 autocomplete has highest authority)
  if (autocomplete) {
    for (const rule of DETECTION_RULES) {
      if (rule.autocompleteMatches.includes(autocomplete)) {
        return { type: rule.type, confidence: 96 };
      }
    }
  }

  // Check specific first/last/full name hints
  const hasFirstNameHint = combinedText.includes('first name') || combinedText.includes('prénom') || combinedText.includes('given name') || combinedText.includes('fname');
  const hasLastNameHint = combinedText.includes('last name') || combinedText.includes('nom de famille') || combinedText.includes('surname') || combinedText.includes('family name') || combinedText.includes('lname');
  const hasFullNameHint = combinedText.includes('full name') || combinedText.includes('fullname') || combinedText.includes('nom complet') || combinedText.includes('your name') || combinedText.includes('contact name') || combinedText.includes('display name');

  // 3. Score against all rules
  let bestMatch: FieldDetectionType | 'unknown' = 'unknown';
  let bestScore = 0;

  for (const rule of DETECTION_RULES) {
    let score = 0;

    // Exact name/id match
    if (rule.exactMatches.includes(name) || rule.exactMatches.includes(elementId)) {
      score += 65;
    }

    // Keyword in name or ID
    for (const kw of rule.keywords) {
      if (name.includes(kw) || elementId.includes(kw)) {
        score += 35;
        break;
      }
    }

    // Label match
    for (const kw of rule.keywords) {
      if (label.includes(kw)) {
        score += 40;
        if (label === kw || label.replace(/[:*]/g, '').trim() === kw) {
          score += 25;
        }
        break;
      }
    }

    // Placeholder match (High weight: placeholders indicate expected value)
    for (const kw of rule.keywords) {
      if (placeholder.includes(kw)) {
        score += 45;
        if (placeholder === kw || placeholder.replace(/[:*]/g, '').trim() === kw) {
          score += 25;
        }
        break;
      }
    }

    // ARIA label match
    for (const kw of rule.keywords) {
      if (ariaLabel.includes(kw)) {
        score += 35;
        break;
      }
    }

    // Boost special combinations
    if (rule.type === 'fullName') {
      if (hasFullNameHint) {
        score += 45;
      } else if (/\bname\b/i.test(combinedText) && !hasFirstNameHint && !hasLastNameHint) {
        // Plain "Name" or "Your Name" without "first" or "last" is full name
        score += 40;
      }
    }

    if (rule.type === 'firstName' && hasFirstNameHint) {
      score += 45;
    }

    if (rule.type === 'lastName' && hasLastNameHint) {
      score += 45;
    }

    if (rule.type === 'postalCode' && (combinedText.includes('postal') || combinedText.includes('code postal') || combinedText.includes('zip') || combinedText.includes('fsa'))) {
      score += 35;
    }

    if (rule.type === 'province' && (combinedText.includes('province') || combinedText.includes('prov') || combinedText.includes('territory'))) {
      score += 35;
    }

    if (rule.type === 'phone' && (combinedText.includes('phone') || combinedText.includes('telephone') || combinedText.includes('mobile') || combinedText.includes('cell'))) {
      score += 35;
    }

    if (rule.type === 'description' && (combinedText.includes('description') || combinedText.includes('about') || combinedText.includes('bio') || combinedText.includes('summary'))) {
      score += 45;
    }

    if (rule.type === 'website' && (combinedText.includes('url') || combinedText.includes('website') || combinedText.includes('web') || combinedText.includes('http'))) {
      score += 45;
    }

    if (rule.type === 'topics' && (combinedText.includes('topic') || combinedText.includes('tag') || combinedText.includes('keyword'))) {
      score += 45;
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = rule.type;
    }
  }

  // Fallback heuristics for textareas or specific tagName
  if (bestScore < 30 && context.tagName.toLowerCase() === 'textarea') {
    return { type: 'comments', confidence: 60 };
  }

  // Normalizing confidence score to max 99
  const confidence = Math.min(99, Math.max(0, bestScore));

  if (confidence < 20) {
    return { type: 'unknown', confidence };
  }

  return { type: bestMatch, confidence };
}

/**
 * Scans a DOM root (e.g. document or container element) to discover and analyze forms and fields.
 */
export function scanDomForFields(root: Document | HTMLElement): FormInspectionReport {
  const reportId = 'report_' + Date.now().toString(36);
  const detectedFields: DetectedField[] = [];
  const forms = Array.from(root.querySelectorAll('form'));

  const inputElements = Array.from(
    root.querySelectorAll('input, select, textarea')
  ) as (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[];

  const fieldTypesSummary: Record<string, number> = {};
  const accessibilityIssues: FormInspectionReport['accessibilityIssues'] = [];

  let requiredCount = 0;
  let optionalCount = 0;

  inputElements.forEach((el, index) => {
    const inputType = el instanceof HTMLInputElement ? el.type.toLowerCase() : el.tagName.toLowerCase();
    // Skip hidden, submit, button, reset
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(inputType)) {
      return;
    }

    const elementId = el.id || '';
    const name = el.name || '';
    const placeholder = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el.placeholder || '' : '';
    const isRequired = el.required || el.getAttribute('aria-required') === 'true';
    const isReadOnly = 'readOnly' in el ? Boolean((el as HTMLInputElement).readOnly) : false;
    const isDisabled = el.disabled || false;
    const autocomplete = el.getAttribute('autocomplete') || '';
    const ariaLabel = el.getAttribute('aria-label') || '';
    const pattern = el instanceof HTMLInputElement ? el.pattern || '' : '';

    // Find associated label
    let label = '';
    if (elementId) {
      const explicitLabel = root.querySelector(`label[for="${elementId}"]`);
      if (explicitLabel) {
        label = explicitLabel.textContent?.trim() || '';
      }
    }
    if (!label) {
      const parentLabel = el.closest('label');
      if (parentLabel) {
        // Clone to exclude el text if needed
        label = parentLabel.textContent?.trim() || '';
      }
    }
    if (!label && ariaLabel) {
      label = ariaLabel;
    }
    if (!label) {
      const prev = el.previousElementSibling;
      if (prev && (prev.tagName === 'LABEL' || prev.tagName === 'SPAN' || prev.tagName === 'P')) {
        label = prev.textContent?.trim() || '';
      }
    }
    if (!label) {
      const container = el.closest('div, dl, fieldset, section');
      if (container) {
        const candidateLabel = container.querySelector('label, dt, legend, [class*="label"], [class*="header"]');
        if (candidateLabel && candidateLabel !== el) {
          label = candidateLabel.textContent?.trim() || '';
        }
      }
    }

    // Check accessibility
    const fieldIdentifier = name || elementId || `field_${index}`;
    if (!label && !placeholder && !ariaLabel) {
      accessibilityIssues.push({
        fieldId: fieldIdentifier,
        fieldName: fieldIdentifier,
        issueType: 'missing-label',
        severity: 'warning',
        message: `Field has no associated <label>, aria-label, or placeholder.`,
      });
    }

    if (!autocomplete && ['email', 'tel', 'text'].includes(inputType)) {
      accessibilityIssues.push({
        fieldId: fieldIdentifier,
        fieldName: fieldIdentifier,
        issueType: 'missing-autocomplete',
        severity: 'info',
        message: `Missing autocomplete attribute on "${fieldIdentifier}" reduces autofill speed.`,
      });
    }

    // Extract select options if select element
    let options: { value: string; label: string }[] | undefined = undefined;
    if (el instanceof HTMLSelectElement) {
      options = Array.from(el.options).map((opt) => ({
        value: opt.value,
        label: opt.text.trim(),
      }));
    }

    const { type, confidence } = detectFieldType({
      id: fieldIdentifier,
      name,
      elementId,
      tagName: el.tagName,
      inputType,
      placeholder,
      label,
      autocomplete,
      pattern,
      ariaLabel,
      isRequired,
      isReadOnly,
      isDisabled,
    });

    if (isRequired) requiredCount++;
    else optionalCount++;

    fieldTypesSummary[type] = (fieldTypesSummary[type] || 0) + 1;

    // Selector
    let selector = el.tagName.toLowerCase();
    if (elementId) selector += `#${elementId}`;
    else if (name) selector += `[name="${name}"]`;

    detectedFields.push({
      id: fieldIdentifier,
      formId: el.form?.id || el.form?.name || undefined,
      name,
      elementId,
      selector,
      detectedType: type,
      confidence,
      label,
      placeholder,
      isRequired,
      isReadOnly,
      isDisabled,
      tagName: el.tagName.toLowerCase(),
      inputType,
      autocomplete,
      pattern,
      options,
      currentValue: el.value,
    });
  });

  return {
    id: reportId,
    url: typeof window !== 'undefined' ? window.location?.href || 'http://localhost' : 'http://localhost',
    timestamp: Date.now(),
    totalForms: forms.length || (detectedFields.length > 0 ? 1 : 0),
    totalFields: detectedFields.length,
    requiredFields: requiredCount,
    optionalFields: optionalCount,
    fieldTypesSummary,
    accessibilityIssues,
    fields: detectedFields,
  };
}
