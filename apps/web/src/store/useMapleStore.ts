import { create } from 'zustand';
import {
  CanadianIdentity,
  CanadianProvinceCode,
  ClipboardItem,
  ProfileTemplate,
  WebsiteProfile,
  SettingsState,
} from '@maplefill/shared';
import { generateCanadianIdentity } from '@maplefill/generator';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
}

interface MapleStore {
  // Active Profile
  currentProfile: CanadianIdentity;
  setCurrentProfile: (profile: CanadianIdentity) => void;
  regenerateProfile: (province?: CanadianProvinceCode | 'all') => void;

  // Saved Profiles
  savedProfiles: CanadianIdentity[];
  saveCurrentProfile: () => void;
  deleteSavedProfile: (id: string) => void;

  // Clipboard
  clipboardHistory: ClipboardItem[];
  addClipboardItem: (item: Omit<ClipboardItem, 'id' | 'timestamp'>) => void;
  togglePinClipboard: (id: string) => void;
  clearClipboard: () => void;

  // Templates
  templates: ProfileTemplate[];
  addTemplate: (template: ProfileTemplate) => void;
  deleteTemplate: (id: string) => void;

  // Website Profiles
  websiteProfiles: WebsiteProfile[];
  addWebsiteProfile: (wp: WebsiteProfile) => void;
  deleteWebsiteProfile: (id: string) => void;

  // Settings
  settings: SettingsState;
  updateSettings: (newSettings: Partial<SettingsState>) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const DEFAULT_TEMPLATES: ProfileTemplate[] = [
  {
    id: 'tmpl_consumer',
    name: 'Canadian E-Commerce Consumer',
    description: 'Standard retail checkout identity with residential address and personal phone',
    category: 'consumer',
    fields: ['fullName', 'email', 'phone', 'addressLine1', 'city', 'province', 'postalCode', 'country'],
  },
  {
    id: 'tmpl_business',
    name: 'Canadian B2B Corporate Buyer',
    description: 'Commercial corporate buyer with company title, corporate email and suite unit',
    category: 'business',
    fields: ['fullName', 'company', 'jobTitle', 'email', 'phone', 'addressLine1', 'addressLine2', 'city', 'province', 'postalCode'],
  },
  {
    id: 'tmpl_quebec',
    name: 'Québec Resident (Francophone)',
    description: 'Profile localized with French street names, Quebec area codes and J/H/G postal codes',
    category: 'consumer',
    provincePreference: 'QC',
    fields: ['fullName', 'email', 'phone', 'addressLine1', 'city', 'province', 'postalCode'],
  },
  {
    id: 'tmpl_dev',
    name: 'Software Tester & QA',
    description: 'Developer test profile with formatted email tags and alphanumeric username',
    category: 'testing',
    fields: ['username', 'email', 'password', 'firstName', 'lastName', 'dateOfBirth'],
  },
];

const INITIAL_SETTINGS: SettingsState = {
  theme: 'light',
  defaultProvince: 'all',
  defaultLocale: 'en',
  defaultProfileCount: 10,
  defaultExportFormat: 'json',
  clipboardHistoryEnabled: true,
  autoCopyOnGenerate: false,
  safeTestSinEnabled: true,
  enableKeyboardShortcuts: true,
  anonymizeInPrivacyMode: true,
};

export const useMapleStore = create<MapleStore>((set, get) => {
  // Load initial settings and saved profiles from localStorage if available
  let loadedSettings = INITIAL_SETTINGS;
  let loadedClipboard: ClipboardItem[] = [];
  let loadedProfiles: CanadianIdentity[] = [];

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const s = localStorage.getItem('maplefill_settings');
      if (s) loadedSettings = { ...INITIAL_SETTINGS, ...JSON.parse(s) };
      const c = localStorage.getItem('maplefill_clipboard');
      if (c) loadedClipboard = JSON.parse(c);
      const p = localStorage.getItem('maplefill_saved_profiles');
      if (p) loadedProfiles = JSON.parse(p);
    } catch {
      // Fallback to defaults
    }
  }

  const initialProfile = generateCanadianIdentity();

  return {
    currentProfile: initialProfile,
    setCurrentProfile: (profile) => set({ currentProfile: profile }),
    regenerateProfile: (province) => {
      const p = generateCanadianIdentity({ province: province || get().settings.defaultProvince });
      set({ currentProfile: p });
      if (get().settings.autoCopyOnGenerate) {
        navigator.clipboard?.writeText(p.fullName);
      }
    },

    savedProfiles: loadedProfiles,
    saveCurrentProfile: () => {
      const current = get().currentProfile;
      const updated = [current, ...get().savedProfiles.filter((p) => p.id !== current.id)];
      set({ savedProfiles: updated });
      localStorage?.setItem('maplefill_saved_profiles', JSON.stringify(updated));
      get().addToast({
        type: 'success',
        title: 'Profile Saved',
        description: `Saved "${current.fullName}" to your local profile studio.`,
      });
    },
    deleteSavedProfile: (id) => {
      const updated = get().savedProfiles.filter((p) => p.id !== id);
      set({ savedProfiles: updated });
      localStorage?.setItem('maplefill_saved_profiles', JSON.stringify(updated));
    },

    clipboardHistory: loadedClipboard,
    addClipboardItem: (item) => {
      if (!get().settings.clipboardHistoryEnabled) return;
      const newItem: ClipboardItem = {
        ...item,
        id: 'clip_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
        timestamp: Date.now(),
      };
      const updated = [newItem, ...get().clipboardHistory.slice(0, 49)];
      set({ clipboardHistory: updated });
      localStorage?.setItem('maplefill_clipboard', JSON.stringify(updated));
    },
    togglePinClipboard: (id) => {
      const updated = get().clipboardHistory.map((item) =>
        item.id === id ? { ...item, isPinned: !item.isPinned } : item
      );
      set({ clipboardHistory: updated });
      localStorage?.setItem('maplefill_clipboard', JSON.stringify(updated));
    },
    clearClipboard: () => {
      const pinnedOnly = get().clipboardHistory.filter((item) => item.isPinned);
      set({ clipboardHistory: pinnedOnly });
      localStorage?.setItem('maplefill_clipboard', JSON.stringify(pinnedOnly));
      get().addToast({ type: 'info', title: 'Clipboard Cleared', description: 'Unpinned entries were removed.' });
    },

    templates: DEFAULT_TEMPLATES,
    addTemplate: (tmpl) => set((s) => ({ templates: [tmpl, ...s.templates] })),
    deleteTemplate: (id) => set((s) => ({ templates: s.templates.filter((t) => t.id !== id) })),

    websiteProfiles: [
      {
        id: 'wp_1',
        domain: 'shopify.test',
        profileName: 'Ontario Retail Checkout',
        provinceCode: 'ON',
        customFieldValues: {},
        lastUsed: Date.now() - 3600000,
        createdAt: Date.now() - 86400000,
      },
    ],
    addWebsiteProfile: (wp) => set((s) => ({ websiteProfiles: [wp, ...s.websiteProfiles] })),
    deleteWebsiteProfile: (id) => set((s) => ({ websiteProfiles: s.websiteProfiles.filter((w) => w.id !== id) })),

    settings: loadedSettings,
    updateSettings: (newSettings) => {
      const updated = { ...get().settings, ...newSettings };
      set({ settings: updated });
      localStorage?.setItem('maplefill_settings', JSON.stringify(updated));
      // Sync document theme class
      if (typeof document !== 'undefined') {
        if (updated.theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else if (updated.theme === 'light') {
          document.documentElement.classList.remove('dark');
        }
      }
    },

    toasts: [],
    addToast: (toast) => {
      const id = 'toast_' + Math.random().toString(36).substring(2, 9);
      set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
      setTimeout(() => {
        get().removeToast(id);
      }, 3500);
    },
    removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  };
});

