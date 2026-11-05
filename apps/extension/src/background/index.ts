// MapleFill Chrome Extension Service Worker
import { generateCanadianIdentity } from '@maplefill/generator';

chrome.runtime.onInstalled.addListener(() => {
  console.log('[MapleFill] Extension installed. Ready for Canadian test autofill.');
});

// Listen for keyboard shortcuts
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'fill_current_page') {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.id) {
      const identity = generateCanadianIdentity();
      chrome.tabs.sendMessage(tab.id, {
        type: 'FILL_PAGE',
        identity,
      });
    }
  }
});

// Relay messages between popup and active tab content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'UPDATE_BADGE' && sender.tab?.id) {
    const count = message.count || 0;
    chrome.action.setBadgeText({
      tabId: sender.tab.id,
      text: count > 0 ? count.toString() : '',
    });
    chrome.action.setBadgeBackgroundColor({
      tabId: sender.tab.id,
      color: '#059669', // Emerald brand green
    });
    sendResponse({ success: true });
  }
  return true;
});

