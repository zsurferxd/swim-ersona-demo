import React, { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  CalendarClock,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  Menu,
  ShieldCheck,
  Users,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import { useSwimApp } from '../context/SwimAppContext';
import { COPY } from '../locales/translations';
import {
  DEMO_ACCOUNTS,
  TRAINING_BENEFITS,
  formatRupiah,
} from '../data/swimSchoolData';
import SwimLogo from './SwimLogo';
import ErsonaBadge from './ErsonaBadge';
import ContactRequestForm from './ContactRequestForm';

const BENEFIT_ICONS = {
  dasar: Waves,
  '4-gaya': Award,
  napas: Wind,
  stamina: Activity,
  'percaya-diri': HeartHandshake,
  koordinasi: Compass,
  'water-safety': ShieldCheck,
  'sesuai-kemampuan': Layers,
};

export default function LandingPage({ onOpenLogin, onQuickDemoRole }) {
  const { language, setLanguage, isEn, packages } = useSwimApp();
  const c = COPY[language];

  const [activeFilter, setActiveFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactPackageId, setContactPackageId] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const filteredPackages =
    activeFilter === 'all'
      ? packages
      : packages.filter((p) => p.category === activeFilter);

  const navItems = [
    { href: '#program', label: c.nav.programs },
    { href: '#harga', label: c.nav.pricing },
    { href: '#manfaat', label: c.nav.benefits },
    { href: '#jadwal', label: c.nav.schedule },
    { href: '#minat', label: isEn ? 'Request a Callback' : 'Minta Dihubungi' },
  ];

  const handleChoosePackage = (packageId) => {
    setContactPackageId(packageId);
    const section = document.getElementById('minat');
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: 'instant', block: 'start' });
  };

  return (
    <div id="top" className="min-h-[100dvh] bg-white text-[#52525B] flex flex-col overflow-x-clip">
      <a href="#main-content" className="skip-link">
        {isEn ? 'Skip to content' : 'Langsung ke isi halaman'}
      </a>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-1.5 px-3 min-[360px]:px-4 sm:gap-4 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-h-[44px] min-w-0 items-center rounded-md py-1"
            aria-label="Ersona Swim School"
          >
            <SwimLogo size="md" showSub={true} subText={c.brandSub} />
          </a>

          <nav
            aria-label={isEn ? 'Main navigation' : 'Navigasi utama'}
            className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#52525B]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-md px-3.5 transition-colors hover:bg-[#F4F4F5] hover:text-[#09090B]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              aria-label={isEn ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'}
              className="inline-flex sm:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-zinc-200 bg-[#F4F4F5] px-2.5 text-xs font-semibold text-[#09090B]"
            >
              {language.toUpperCase()}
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
                className={`min-h-[40px] min-w-[40px] rounded-md px-2.5 text-xs font-semibold transition-colors ${
                  language === 'id'
                    ? 'bg-white text-[#09090B] shadow-xs'
                    : 'text-[#52525B] hover:text-[#09090B]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[40px] min-w-[40px] rounded-md px-2.5 text-xs font-semibold transition-colors ${
                  language === 'en'
                    ? 'bg-white text-[#09090B] shadow-xs'
                    : 'text-[#52525B] hover:text-[#09090B]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
            >
              {c.nav.login}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={c.nav.menu}
              className="inline-flex lg:hidden min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium text-[#09090B] hover:bg-[#F4F4F5]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
              )}
              <span>{c.nav.menu}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden">
            <nav aria-label={isEn ? 'Mobile navigation' : 'Navigasi seluler'} className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#09090B] hover:bg-[#F4F4F5]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="mt-2 flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0F766E] px-5 text-base font-semibold text-white hover:bg-[#115E59]"
              >
                {c.nav.login}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* HERO SECTION */}
        <section
          id="program"
          className="border-b border-zinc-200 bg-white py-10 sm:py-14 lg:py-16"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#09090B] leading-[1.12] sm:text-5xl">
                {c.hero.title}
              </h1>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#52525B] sm:text-lg">
                {c.hero.subtitle}
              </p>

              <p className="mt-4 font-mono text-sm font-medium text-[#0F766E] tabular-nums">
                {c.hero.factLine}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  id="hero-primary-cta"
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0F766E] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  {c.hero.primaryCta}
                </button>
                <a
                  href="#harga"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-zinc-300 bg-white px-6 py-3 text-base font-semibold text-[#09090B] transition-colors hover:bg-[#F4F4F5]"
                >
                  {c.hero.secondaryCta}
                </a>
              </div>

              <ul
                aria-label={isEn ? 'Training pillars' : 'Pilar latihan'}
                className="mt-8 grid grid-cols-2 gap-3 border-t border-zinc-200 pt-5 sm:grid-cols-4"
              >
                {c.hero.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-2 text-sm font-medium text-[#09090B]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#0F766E]"
                      aria-hidden="true"
                      strokeWidth={2}
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#F4F4F5]">
                <img
                  src="/images/photo-f143044637-960.jpg"
                  srcSet="/images/photo-f143044637-500.jpg 500w, /images/photo-f143044637-960.jpg 960w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width="960"
                  height="722"
                  fetchPriority="high"
                  alt={
                    isEn
                      ? 'Indoor swimming pool with starting blocks and training lanes'
                      : 'Kolam renang indoor dengan balok start dan lintasan latihan'
                  }
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#F4F4F5]">
                <img
                  src="/images/photo-f5387026-960.jpg"
                  srcSet="/images/photo-f5387026-500.jpg 500w, /images/photo-f5387026-960.jpg 960w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width="960"
                  height="640"
                  alt={
                    isEn
                      ? 'Competition lap pool divided by lane ropes'
                      : 'Kolam lintasan dengan tali pembatas jalur renang'
                  }
                  className="aspect-[21/9] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PRICING & PACKAGES SECTION */}
        <section id="harga" className="bg-[#F4F4F5] py-14 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#09090B] sm:text-4xl">
                  {c.pricing.heading}
                </h2>
                <p className="mt-2 text-base text-[#52525B]">{c.pricing.lead}</p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label={isEn ? 'Filter packages' : 'Saring paket'}
              >
                {[
                  { key: 'all', label: c.pricing.filters.all },
                  { key: 'anak', label: c.pricing.filters.anak },
                  { key: 'privat', label: c.pricing.filters.privat },
                  { key: 'prestasi', label: c.pricing.filters.prestasi },
                ].map((tab) => {
                  const active = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab.key)}
                      className={`min-h-[44px] rounded-lg px-4 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#121512] text-white'
                          : 'border border-zinc-300 bg-white text-[#09090B] hover:bg-zinc-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-[#0F766E]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#09090B]">
                        {pkg.name}
                      </h3>
                      <span className="rounded-md bg-[#F0FDFA] px-2.5 py-1 font-mono text-xs font-semibold text-[#115E59] tabular-nums">
                        {pkg.totalMeetings}x {c.pricing.sessionsSuffix}
                      </span>
                    </div>

                    <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[#09090B] tabular-nums">
                      {formatRupiah(pkg.price)}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0F766E]">
                      {isEn ? pkg.billingRuleEn : pkg.billingRuleId}
                    </p>

                    <dl className="mt-5 space-y-2 border-t border-zinc-200 pt-4 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[#52525B]">{isEn ? 'Ratio' : 'Rasio'}</dt>
                        <dd className="font-semibold text-[#09090B]">
                          {isEn ? pkg.ratioEn : pkg.ratioId}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[#52525B]">{isEn ? 'Age / Skill' : 'Syarat'}</dt>
                        <dd className="text-right font-semibold text-[#09090B]">
                          {isEn ? pkg.ageRuleEn : pkg.ageRuleId}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoosePackage(pkg.id)}
                    aria-label={`${c.pricing.choosePkg}: ${pkg.name}`}
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#121512] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
                  >
                    {c.pricing.choosePkg}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION ON DARK OBSIDIAN BAND */}
        <section id="manfaat" className="bg-[#121512] py-14 text-white sm:py-20">
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {c.benefits.heading}
              </h2>
              <p className="mt-3 text-base text-zinc-300">{c.benefits.lead}</p>

              <div className="mt-7 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                <img
                  src="/images/photo-f143044638-960.jpg"
                  srcSet="/images/photo-f143044638-500.jpg 500w, /images/photo-f143044638-960.jpg 960w"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  width="960"
                  height="722"
                  loading="lazy"
                  alt={
                    isEn
                      ? 'Close view of swimming pool starting blocks and clear water lanes'
                      : 'Tampilan dekat balok start dan jalur air kolam renang'
                  }
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {TRAINING_BENEFITS.map((item) => {
                const Icon = BENEFIT_ICONS[item.id] || Waves;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-800 bg-[#181C18] p-5"
                  >
                    <Icon
                      className="h-5 w-5 text-[#2DD4BF]"
                      aria-hidden="true"
                      strokeWidth={1.75}
                    />
                    <h3 className="mt-3 font-display text-lg font-medium text-white">
                      {isEn ? item.titleEn : item.titleId}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                      {isEn ? item.descEn : item.descId}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* POOL SCHEDULE & 4-ROLE WORKFLOW PREVIEW */}
        <section id="jadwal" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
            <div className="max-w-[60ch]">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#09090B] sm:text-4xl">
                {c.schedule.heading}
              </h2>
              <p className="mt-2 text-base text-[#52525B]">{c.schedule.lead}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-6 lg:col-span-5">
                <div className="flex items-center gap-2">
                  <CalendarClock
                    className="h-5 w-5 text-[#0F766E]"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                  <h3 className="font-display text-xl font-semibold text-[#09090B]">
                    {c.schedule.hoursTitle}
                  </h3>
                </div>

                <dl className="mt-4 divide-y divide-zinc-200 text-sm">
                  {c.schedule.hoursRows.map((row) => (
                    <div key={row.day} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="font-medium text-[#09090B]">{row.day}</dt>
                      <dd className="font-mono text-[#52525B] tabular-nums">{row.time}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 rounded-lg border border-zinc-200 bg-white p-4 text-sm text-[#52525B]">
                  {isEn
                    ? 'Warm kids pool 0.8m and main 25m 6-lane pool.'
                    : 'Kolam hangat anak 0.8m dan kolam utama 25m 6 lintasan.'}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                  <h3 className="font-display text-xl font-semibold text-[#09090B]">
                    {c.schedule.rolesTitle}
                  </h3>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <div
                      key={acc.role}
                      className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold text-[#09090B]">
                            {isEn ? acc.labelEn : acc.labelId}
                          </h4>
                          <span className="shrink-0 whitespace-nowrap rounded bg-[#F4F4F5] px-2 py-0.5 font-mono text-xs font-medium text-[#09090B]">
                            {acc.username} / {acc.password}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[#52525B]">
                          {isEn ? acc.summaryEn : acc.summaryId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onQuickDemoRole(acc.role)}
                        className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                      >
                        {isEn ? `Open ${acc.labelEn}` : `Masuk ${acc.role.toUpperCase()}`}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <ContactRequestForm packageId={contactPackageId} onPackageChange={setContactPackageId} />
      </main>

      {/* DARK OBSIDIAN FOOTER */}
      <footer className="bg-[#121512] py-12 text-zinc-300">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SwimLogo inverted={true} size="lg" showSub={true} subText={c.brandSub} />
              <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium text-white">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="hover:text-[#2DD4BF]">
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="font-semibold text-[#2DD4BF] hover:underline"
                >
                  {c.nav.login}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ErsonaBadge dark={true} />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-zinc-800 pt-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Ersona Swim School Demo · 2026</p>
            <details className="text-zinc-400">
              <summary className="inline-flex min-h-[44px] items-center hover:text-zinc-200">
                Photographs via Wikimedia Commons
              </summary>
              <p className="mt-2 max-w-[70ch] leading-relaxed text-zinc-400">
                Pool lane stand-in photos: KeepActive Australia (CC BY-SA 4.0) and Xander (CC BY 2.0) via Wikimedia Commons.
              </p>
            </details>
          </div>
        </div>
      </footer>
    </div>
  );
}
