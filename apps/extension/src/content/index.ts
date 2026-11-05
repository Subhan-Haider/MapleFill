import { scanDomForFields } from '@maplefill/form-detection';
import { fillFormWithIdentity } from '@maplefill/form-filling';
import { CanadianIdentity } from '@maplefill/shared';

console.log('[MapleFill] Content script injected.');

// Send initial badge count
try {
  const initialReport = scanDomForFields(document);
  if (initialReport.totalFields > 0) {
    chrome.runtime.sendMessage({
      type: 'UPDATE_BADGE',
      count: initialReport.totalFields,
    }).catch(() => {});
  }
} catch {
  // Silent catch in restricted iframes
}

// Message handler
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'SCAN_PAGE') {
    try {
      const report = scanDomForFields(document);
      sendResponse({ success: true, report });
    } catch (err) {
      sendResponse({ success: false, error: (err as Error).message });
    }
    return true;
  }

  if (message.type === 'FILL_PAGE') {
    try {
      const identity: CanadianIdentity = message.identity;
      const result = fillFormWithIdentity(document, identity, message.options || {});
      sendResponse({ success: true, result });
    } catch (err) {
      sendResponse({ success: false, error: (err as Error).message });
    }
    return true;
  }

  if (message.type === 'CLEAR_FIELDS') {
    try {
      const inputs = Array.from(document.querySelectorAll('input, select, textarea')) as (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[];
      let cleared = 0;
      for (const el of inputs) {
        if (!el.readOnly && !el.disabled && !['hidden', 'submit', 'button', 'reset'].includes(el.type)) {
          el.value = '';
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
          cleared++;
        }
      }
      sendResponse({ success: true, cleared });
    } catch (err) {
      sendResponse({ success: false, error: (err as Error).message });
    }
    return true;
  }

  return true;
});

