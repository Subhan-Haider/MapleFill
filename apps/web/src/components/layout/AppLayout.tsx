import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useMapleStore } from '../../store/useMapleStore';
import {
  LayoutDashboard,
  User,
  MapPin,
  Mail,
  Phone,
  Zap,
  ShieldCheck,
  Search,
  Code,
  FileCode,
  Database,
  Lock,
  Clipboard,
  Layers,
  Settings,
  BookOpen,
  Globe,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  Radio,
  ArrowUpFromLine,
  ArrowDownToLine,
  Wifi,
} from 'lucide-react';

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Generators',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/identity', label: 'Identity Studio', icon: User },
      { to: '/addresses', label: 'Canadian Addresses', icon: MapPin },
      { to: '/emails', label: 'Safe Emails', icon: Mail },
      { to: '/phones', label: 'Canadian Phones', icon: Phone },
      { to: '/autofill', label: 'AutoFill Extension', icon: Zap },
    ],
  },
  {
    title: 'API & Database',
    items: [
      { to: '/api-generator', label: 'API Data Generator', icon: Code },
      { to: '/api-mock', label: 'Fake API Response', icon: FileCode },
      { to: '/db-seeder', label: 'Database Seeder', icon: Database },
    ],
  },
  {
    title: 'Privacy & Profiles',
    items: [
      { to: '/privacy-mode', label: 'Privacy Test Mode', icon: Lock },
      { to: '/clipboard', label: 'Smart Clipboard', icon: Clipboard },
      { to: '/templates', label: 'Profile Templates', icon: Layers },
      { to: '/website-profiles', label: 'Website Profiles', icon: Globe },
    ],
  },
  {
    title: 'System',
    items: [
      { to: '/settings', label: 'Settings', icon: Settings },
      { to: '/docs', label: 'Documentation', icon: BookOpen },
      { to: '/privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
    ],
  },
];

export default function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const {
    currentProfile,
    regenerateProfile,
    settings,
    updateSettings,
    toasts,
    removeToast,
    extensionConnected,
    isSyncingExtension,
    syncStatusMessage,
    pushProfileToExtension,
    pullProfileFromExtension,
  } = useMapleStore();
  const navigate = useNavigate();

  const toggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: nextTheme });
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (q.includes('address')) navigate('/addresses');
      else if (q.includes('email')) navigate('/emails');
      else if (q.includes('phone')) navigate('/phones');
      else if (q.includes('api')) navigate('/api-generator');
      else if (q.includes('sql') || q.includes('database')) navigate('/db-seeder');
      else if (q.includes('privacy') || q.includes('mask')) navigate('/privacy-mode');
      else navigate('/identity');
      setSearchQuery('');
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased font-sans transition-colors duration-200">
      {/* Toast Notification Container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            onClick={() => removeToast(toast.id)}
            className="pointer-events-auto p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-start gap-3 transition-all duration-200 animate-slide-in cursor-pointer"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
              ✓
            </div>
            <div className="flex-1">
              <div className="font-semibold text-xs text-slate-900 dark:text-white">{toast.title}</div>
              {toast.description && (
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{toast.description}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white dark:bg-slate-900/95 border-r border-slate-200/80 dark:border-slate-800 z-40 flex flex-col transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80">
          <NavLink to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 font-bold text-lg">
              🍁
            </div>
            <div>
              <div className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-none">
                MapleFill
              </div>
              <div className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 tracking-wider mt-0.5">
                Canadian Test Suite
              </div>
            </div>
          </NavLink>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 text-xs">
          {NAV_SECTIONS.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                {section.title}
              </div>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-2 rounded-xl font-medium transition duration-150 ${
                        isActive
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                      }`
                    }
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer Mini-Card */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Active Test Persona</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                {currentProfile.address.provinceCode}
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {currentProfile.fullName}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {currentProfile.email}
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-2">
              <button
                onClick={() => regenerateProfile()}
                className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[10px] flex items-center justify-center gap-1 transition"
              >
                <Sparkles className="w-3 h-3" /> Regenerate
              </button>
              <button
                onClick={() => pushProfileToExtension()}
                disabled={isSyncingExtension}
                title="Send current active persona to Chrome Extension"
                className="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold text-[10px] flex items-center justify-center gap-1 transition disabled:opacity-50"
              >
                <ArrowUpFromLine className="w-3 h-3 text-emerald-500" /> Send to Ext
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 px-4 lg:px-8 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Quick Search */}
            <div className="relative max-w-md hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search tools (e.g. addresses, autofill, seed)..."
                className="w-72 lg:w-96 pl-9 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-500 transition"
              />
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            {/* Live Extension Sync Badge */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-xs">
              <div className="flex items-center gap-1">
                <span className={`w-2 h-2 rounded-full ${extensionConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
                <span className="font-semibold text-[11px] text-slate-700 dark:text-slate-300">
                  {extensionConnected ? 'Extension Sync Online' : 'Extension Ready'}
                </span>
              </div>
              <div className="h-3 w-[1px] bg-slate-300 dark:bg-slate-700 mx-0.5" />
              <button
                onClick={() => pushProfileToExtension()}
                disabled={isSyncingExtension}
                title="Send current active profile to Browser Extension"
                className="p-1 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              >
                <ArrowUpFromLine className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => pullProfileFromExtension()}
                disabled={isSyncingExtension}
                title="Pull active profile from Extension"
                className="p-1 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Canadian Badge */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300 font-medium">
              <span>🇨🇦</span>
              <span>13 Provinces</span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              title={`Switch to ${settings.theme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Identity Studio Shortcut */}
            <NavLink
              to="/identity"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Identity Studio</span>
            </NavLink>
          </div>
        </header>

        {/* Global Sync Notification Bar */}
        {syncStatusMessage && (
          <div className="bg-emerald-600 text-white text-xs py-1.5 px-4 text-center font-medium shadow-inner flex items-center justify-center gap-2">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>{syncStatusMessage}</span>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800/80 py-6 px-4 lg:px-8 text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">MapleFill</span>
              <span>- Privacy-first Canadian test data generator & form testing suite.</span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <NavLink to="/docs" className="hover:text-emerald-600">Docs</NavLink>
              <NavLink to="/privacy-policy" className="hover:text-emerald-600">Privacy Policy</NavLink>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">100% Client-Side • Two-Way Sync Ready</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
