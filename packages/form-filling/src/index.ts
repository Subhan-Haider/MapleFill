import { CanadianIdentity, FieldDetectionType } from '@maplefill/shared';
import { detectFieldType } from '@maplefill/form-detection';

export interface FillOptions {
  confidenceThreshold?: number; // default 30
  overrideValues?: Record<string, string>;
  skipUnmatched?: boolean;
}

export interface FillResult {
  totalScanned: number;
  totalFilled: number;
  totalSkipped: number;
  filledDetails: {
    fieldId: string;
    fieldName: string;
    detectedType: string;
    filledValue: string;
  }[];
}

/**
 * Maps a Canadian fictional identity to a value based on detected field type.
 */
export function getValueForFieldType(
  type: FieldDetectionType | 'unknown',
  identity: CanadianIdentity
): string {
  switch (type) {
    case 'firstName':
      return identity.firstName;
    case 'lastName':
      return identity.lastName;
    case 'fullName':
      return identity.fullName;
    case 'email':
      return identity.email;
    case 'phone':
      return identity.phoneFormatted;
    case 'addressLine1':
      return identity.address.addressLine1;
    case 'addressLine2':
      return identity.address.addressLine2 || '';
    case 'city':
      return identity.address.city;
    case 'province':
      return identity.address.provinceCode;
    case 'postalCode':
      return identity.address.postalCode;
    case 'country':
      return 'Canada';
    case 'username':
      return identity.username;
    case 'company':
      return identity.company;
    case 'jobTitle':
      return identity.jobTitle;
    case 'dateOfBirth':
      return identity.dateOfBirth;
    case 'website':
      return identity.website;
    case 'password':
      return 'MapleFill@Test2026!';
    case 'comments':
      return identity.bio || 'Canadian automated test form submission.';
    case 'description':
      return identity.bio || `${identity.company} automated test repository and developer workspace.`;
    case 'topics':
      return 'canada, open-source, test-data, developer-tools';
    case 'terms':
      return 'true';
    default:
      return '';
  }
}

/**
 * Safely updates input values across React, Vue, Angular, and vanilla DOM.
 * React 16+ overrides value setters on HTMLInputElement prototypes.
 */
export function setNativeValue(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  value: string | boolean
): void {
  if (element instanceof HTMLInputElement) {
    if (element.type === 'checkbox' || element.type === 'radio') {
      const boolVal = typeof value === 'boolean' ? value : value === 'true' || value === '1';
      const checkedSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'checked'
      )?.set;
      if (checkedSetter) {
        checkedSetter.call(element, boolVal);
      } else {
        element.checked = boolVal;
      }
      element.dispatchEvent(new Event('click', { bubbles: true }));
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }

    const valueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      'value'
    )?.set;
    if (valueSetter) {
      valueSetter.call(element, String(value));
    } else {
      element.value = String(value);
    }
  } else if (element instanceof HTMLTextAreaElement) {
    const valueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      'value'
    )?.set;
    if (valueSetter) {
      valueSetter.call(element, String(value));
    } else {
      element.value = String(value);
    }
  } else if (element instanceof HTMLSelectElement) {
    // Try to match option by value, province code, or text
    const strVal = String(value).toLowerCase().trim();
    let matchedIndex = -1;

    for (let i = 0; i < element.options.length; i++) {
      const opt = element.options[i];
      const optVal = opt.value.toLowerCase().trim();
      const optText = opt.text.toLowerCase().trim();
      if (optVal === strVal || optText === strVal || optText.includes(strVal)) {
        matchedIndex = i;
        break;
      }
    }

    if (matchedIndex >= 0) {
      element.selectedIndex = matchedIndex;
    } else if (element.options.length > 1) {
      element.selectedIndex = 1; // Default to first valid non-placeholder option
    }

    const selectSetter = Object.getOwnPropertyDescriptor(
      window.HTMLSelectElement.prototype,
      'value'
    )?.set;
    if (selectSetter && matchedIndex >= 0) {
      selectSetter.call(element, element.options[matchedIndex].value);
    }
  }

  // Dispatch events so React, Vue, Angular, Svelte listeners trigger
  element.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
  element.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));
}

/**
 * Fills all detected fields in a given container or document using the provided Canadian identity.
 */
export function fillFormWithIdentity(
  root: Document | HTMLElement,
  identity: CanadianIdentity,
  options: FillOptions = {}
): FillResult {
  const threshold = options.confidenceThreshold ?? 25;
  const elements = Array.from(
    root.querySelectorAll('input, select, textarea')
  ) as (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[];

  const filledDetails: FillResult['filledDetails'] = [];
  let totalFilled = 0;
  let totalSkipped = 0;

  for (const el of elements) {
    const inputType = el instanceof HTMLInputElement ? el.type.toLowerCase() : el.tagName.toLowerCase();
    if (['hidden', 'submit', 'button', 'reset', 'image'].includes(inputType)) {
      continue;
    }
    const isReadOnly = 'readOnly' in el ? Boolean((el as HTMLInputElement).readOnly) : false;
    if (isReadOnly || el.disabled) {
      totalSkipped++;
      continue;
    }

    // Comprehensive label discovery
    let label = '';
    const doc = el.ownerDocument || (root instanceof Document ? root : document);
    if (el.id) {
      const explicitLabel = doc.querySelector(`label[for="${el.id}"]`);
      if (explicitLabel) {
        label = explicitLabel.textContent?.trim() || '';
      }
    }
    if (!label) {
      const parentLabel = el.closest('label');
      if (parentLabel) {
        label = parentLabel.textContent?.trim() || '';
      }
    }
    if (!label && el.getAttribute('aria-label')) {
      label = el.getAttribute('aria-label') || '';
    }
    if (!label && el.getAttribute('aria-labelledby')) {
      const ariaEl = doc.getElementById(el.getAttribute('aria-labelledby') || '');
      if (ariaEl) {
        label = ariaEl.textContent?.trim() || '';
      }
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

    const fieldId = el.name || el.id || 'field';
    const placeholder = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el.placeholder || '' : '';
    const autocomplete = el.getAttribute('autocomplete') || '';
    const ariaLabel = el.getAttribute('aria-label') || '';

    const detection = detectFieldType({
      id: fieldId,
      name: el.name,
      elementId: el.id,
      tagName: el.tagName,
      inputType,
      placeholder,
      label,
      autocomplete,
      ariaLabel,
    });

    if (detection.type === 'unknown' || detection.confidence < threshold) {
      totalSkipped++;
      continue;
    }

    // Check manual override
    let fillValue = options.overrideValues?.[fieldId];
    if (!fillValue) {
      fillValue = getValueForFieldType(detection.type, identity);
    }

    if (fillValue) {
      setNativeValue(el, fillValue);
      totalFilled++;
      filledDetails.push({
        fieldId,
        fieldName: el.name || el.id,
        detectedType: detection.type,
        filledValue: fillValue,
      });
    } else {
      totalSkipped++;
    }
  }

  return {
    totalScanned: elements.length,
    totalFilled,
    totalSkipped,
    filledDetails,
  };
}
