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

// 1. Announce extension availability to web applications (such as MapleFill Web App)
try {
  window.postMessage(
    {
      source: 'MAPLEFILL_EXTENSION',
      type: 'EXTENSION_DETECTED',
      version: '1.0.0',
      connected: true,
    },
    '*'
  );
} catch {
  // Ignore
}

// 2. Bidirectional Window Message Bridge with the MapleFill Web App
window.addEventListener('message', async (event) => {
  // Only accept messages from MapleFill web app
  if (!event.data || event.data.source !== 'MAPLEFILL_WEB') return;

  switch (event.data.type) {
    case 'PING': {
      window.postMessage(
        {
          source: 'MAPLEFILL_EXTENSION',
          type: 'PONG',
          version: '1.0.0',
          connected: true,
        },
        '*'
      );
      break;
    }

    case 'SYNC_PROFILE_TO_EXTENSION': {
      const profile = event.data.profile as CanadianIdentity;
      if (profile && typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.local.set({
          currentProfile: profile,
          syncedProfile: profile,
          lastSyncedAt: Date.now(),
          source: 'maplefill-web',
        }, () => {
          window.postMessage(
            {
              source: 'MAPLEFILL_EXTENSION',
              type: 'PROFILE_SYNCED_ACK',
              profileId: profile.id,
              profileName: profile.fullName,
              timestamp: Date.now(),
            },
            '*'
          );
        });
      }
      break;
    }

    case 'REQUEST_EXTENSION_PROFILE': {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.local.get(['currentProfile', 'syncedProfile'], (result) => {
          const profile = result.syncedProfile || result.currentProfile || null;
          window.postMessage(
            {
              source: 'MAPLEFILL_EXTENSION',
              type: 'EXTENSION_PROFILE_RESPONSE',
              profile,
              timestamp: Date.now(),
            },
            '*'
          );
        });
      }
      break;
    }

    case 'TRIGGER_FILL_FORM': {
      try {
        const identity: CanadianIdentity = event.data.identity;
        if (identity) {
          const result = fillFormWithIdentity(document, identity, event.data.options || {});
          window.postMessage(
            {
              source: 'MAPLEFILL_EXTENSION',
              type: 'FILL_COMPLETED',
              result,
            },
            '*'
          );
        }
      } catch (err) {
        window.postMessage(
          {
            source: 'MAPLEFILL_EXTENSION',
            type: 'FILL_ERROR',
            error: (err as Error).message,
          },
          '*'
        );
      }
      break;
    }

    default:
      break;
  }
});

// 3. Message handler for extension popup and background service worker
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
