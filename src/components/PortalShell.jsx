import React from 'react';
import { ArrowLeft, LogOut, RotateCcw } from 'lucide-react';
import { useSwimApp } from '../context/SwimAppContext';
import { useAppHistory } from '../hooks/useAppHistory';
import { COPY } from '../locales/translations';
import { DEMO_ACCOUNTS } from '../data/swimSchoolData';
import SwimLogo from './SwimLogo';
import ErsonaBadge from './ErsonaBadge';

export default function PortalShell({
  navItems,
  activeTab,
  onSelectTab,
  pageTitle,
  onBackHome,
  children,
}) {
  const {
    currentUser,
    language,
    setLanguage,
    isEn,
    quickLogin,
    logout,
    resetDemoData,
  } = useSwimApp();
  const { navigate } = useAppHistory();

  const c = COPY[language].portal;

  return (
    <div className="min-h-[100dvh] bg-[#F4F4F5] text-[#52525B] flex">
      <a href="#portal-main" className="skip-link">
        {isEn ? 'Skip to workspace' : 'Langsung ke area kerja'}
      </a>

      {/* DESKTOP OBSIDIAN SIDEBAR */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-[#121512] p-4 text-white sticky top-0 h-[100dvh] overflow-y-auto">
        <div>
          <div className="px-2 py-2">
            <SwimLogo inverted={true} size="sm" showSub={true} subText={COPY[language].brandSub} />
          </div>

          <div className="mt-5 rounded-lg border border-zinc-800 bg-[#181C18] p-3">
            <p className="font-mono text-xs font-medium text-[#2DD4BF]">
              {currentUser?.role?.toUpperCase()}
            </p>
            <p className="mt-0.5 truncate text-sm font-semibold text-white">
              {currentUser?.displayName}
            </p>
          </div>

          <nav aria-label={isEn ? 'Portal navigation' : 'Navigasi portal'} className="mt-6 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F766E] text-white font-semibold'
                      : 'text-zinc-300 hover:bg-zinc-800/80 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />}
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-xs tabular-nums text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-zinc-800 pt-4">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-3 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={1.75} />
            <span>{c.resetDemo}</span>
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={1.75} />
              <span>{c.backToProfile}</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={1.75} />
              <span>{c.logout}</span>
            </button>
          </div>
          <ErsonaBadge dark={true} compact={true} />
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white">
          <div className="flex min-h-[64px] items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={onBackHome}
                aria-label={c.backToProfile}
                className="inline-flex lg:hidden min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-[#09090B] hover:bg-[#F4F4F5]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-display text-lg font-semibold tracking-tight text-[#09090B] sm:text-2xl">
                  {pageTitle}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <label htmlFor="quick-role-select" className="sr-only">
                {c.switchRole}
              </label>
              <select
                id="quick-role-select"
                value={currentUser?.role || 'member'}
                onChange={(e) => {
                  quickLogin(e.target.value);
                  navigate('/dashboard', { replace: true });
                }}
                className="min-h-[44px] max-w-[140px] sm:max-w-none rounded-lg border border-zinc-300 bg-white px-2.5 text-xs font-semibold text-[#09090B] focus:border-[#0F766E] sm:px-3 sm:text-sm"
              >
                {DEMO_ACCOUNTS.map((acc) => (
                  <option key={acc.role} value={acc.role}>
                    {isEn ? acc.labelEn : acc.labelId}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
                aria-label={isEn ? 'Switch to Indonesian' : 'Ganti ke bahasa Inggris'}
                className="inline-flex sm:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-zinc-200 bg-[#F4F4F5] px-2 text-xs font-semibold text-[#09090B]"
              >
                {language.toUpperCase()}
              </button>

              <button
                type="button"
                onClick={logout}
                aria-label={c.logout}
                className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-zinc-200 bg-white text-[#09090B] hover:bg-[#F4F4F5]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
              </button>

              <div
                className="hidden sm:inline-flex items-center rounded-lg border border-zinc-200 bg-[#F4F4F5] p-0.5"
                role="group"
                aria-label={isEn ? 'Select language' : 'Pilih bahasa'}
              >
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  aria-pressed={language === 'id'}
                  className={`min-h-[38px] min-w-[36px] rounded-md px-2 text-xs font-semibold ${
                    language === 'id' ? 'bg-white text-[#09090B] shadow-xs' : 'text-[#52525B]'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`min-h-[38px] min-w-[36px] rounded-md px-2 text-xs font-semibold ${
                    language === 'en' ? 'bg-white text-[#09090B] shadow-xs' : 'text-[#52525B]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </header>

        <main
          id="portal-main"
          className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-5 pb-24 sm:px-6 lg:px-8 lg:py-6 lg:pb-10"
        >
          {children}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        aria-label={isEn ? 'Mobile portal menu' : 'Menu portal seluler'}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white lg:hidden pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-flow-col auto-cols-fr gap-0.5 px-1.5 py-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-lg px-0.5 py-1 text-[11px] font-medium transition-colors ${
                  isActive ? 'bg-[#F0FDFA] font-semibold text-[#115E59]' : 'text-[#52525B]'
                }`}
              >
                {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />}
                <span className="truncate max-w-full">{item.shortLabel || item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute right-1.5 top-1 rounded-full bg-[#0F766E] px-1.5 font-mono text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
