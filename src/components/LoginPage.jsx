import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, RotateCcw, ShieldAlert } from 'lucide-react';
import { useSwimApp } from '../context/SwimAppContext';
import { COPY } from '../locales/translations';
import { DEMO_ACCOUNTS } from '../data/swimSchoolData';
import SwimLogo from './SwimLogo';
import ErsonaBadge from './ErsonaBadge';

export default function LoginPage({ onBackHome, pendingPackageName, onLoginSuccess }) {
  const { language, setLanguage, isEn, loginWithCredentials, quickLogin, resetDemoData } =
    useSwimApp();
  const c = COPY[language].login;

  const [username, setUsername] = useState('member');
  const [password, setPassword] = useState('member123');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [resetNotice, setResetNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const result = loginWithCredentials(username, password);
    if (!result.ok) {
      setErrorMsg(c.invalidError);
      return;
    }
    onLoginSuccess(result.user);
  };

  const handleQuickRole = (acc) => {
    setUsername(acc.username);
    setPassword(acc.password);
    setErrorMsg('');
    const ok = quickLogin(acc.role);
    if (ok) {
      onLoginSuccess(acc);
    }
  };

  const handleReset = () => {
    resetDemoData();
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 2600);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F4F5] text-[#52525B] flex flex-col">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex min-h-[68px] max-w-[1200px] items-center justify-between gap-2 px-4 py-2 sm:gap-4 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
            <span>{c.backHome}</span>
          </button>

          <div
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-[#F4F4F5] p-0.5"
            role="group"
            aria-label={isEn ? 'Select language' : 'Pilih bahasa'}
          >
            <button
              type="button"
              onClick={() => setLanguage('id')}
              aria-pressed={language === 'id'}
              className={`min-h-[40px] min-w-[40px] rounded-md px-2.5 text-xs font-semibold ${
                language === 'id' ? 'bg-white text-[#09090B] shadow-xs' : 'text-[#52525B]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[40px] min-w-[40px] rounded-md px-2.5 text-xs font-semibold ${
                language === 'en' ? 'bg-white text-[#09090B] shadow-xs' : 'text-[#52525B]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1200px] flex-1 items-start px-4 py-8 sm:px-8 lg:py-12">
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: LOGIN FORM */}
          <section className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 lg:col-span-5">
            <SwimLogo size="md" showSub={true} subText={COPY[language].brandSub} />

            <h1 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#09090B]">
              {c.heading}
            </h1>
            <p className="mt-1 text-sm text-[#52525B]">{c.lead}</p>

            {pendingPackageName && (
              <div className="mt-4 rounded-lg border border-[#0F766E]/30 bg-[#F0FDFA] p-3 text-sm font-medium text-[#115E59]">
                {isEn
                  ? `Package selected: ${pendingPackageName}. Sign in as Member to register.`
                  : `Paket dipilih: ${pendingPackageName}. Masuk sebagai Member untuk mendaftar.`}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="login-username"
                  className="block text-sm font-semibold text-[#09090B]"
                >
                  {c.usernameLabel}
                </label>
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1 min-h-[48px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-base text-[#09090B] focus:border-[#0F766E]"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-[#09090B]"
                >
                  {c.passwordLabel}
                </label>
                <div className="relative mt-1">
                  <input
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="min-h-[48px] w-full rounded-lg border border-zinc-300 bg-white pl-3.5 pr-12 text-base text-[#09090B] focus:border-[#0F766E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Sembunyikan password' : 'Tampilkan password'}
                    className="absolute right-1 top-1 flex h-[40px] w-[40px] items-center justify-center rounded-md text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#09090B]"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-[#B91C1C]"
                >
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#0F766E] px-5 text-base font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                {c.submitBtn}
              </button>
            </form>

            <div className="mt-5 border-t border-zinc-200 pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-[#09090B] hover:bg-[#F4F4F5]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
                <span>{c.resetBtn}</span>
              </button>
              {resetNotice && (
                <p role="status" className="mt-2 text-center text-xs font-medium text-[#047857]">
                  {isEn ? 'Demo data restored.' : 'Data demo dikembalikan ke awal.'}
                </p>
              )}
            </div>
          </section>

          {/* RIGHT: COMPACT DEMO ACCOUNTS */}
          <section className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                <h2 className="font-display text-xl font-semibold text-[#09090B]">
                  {c.demoBoxTitle}
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <div
                    key={acc.role}
                    className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#09090B]">
                          {isEn ? acc.labelEn : acc.labelId}
                        </h3>
                        <span className="rounded bg-[#121512] px-2 py-0.5 font-mono text-xs font-medium text-[#2DD4BF]">
                          {acc.role.toUpperCase()}
                        </span>
                      </div>

                      <div className="mt-2.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-[#09090B]">
                        {acc.username} / {acc.password}
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                        {isEn ? acc.summaryEn : acc.summaryId}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickRole(acc)}
                      className="mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#121512] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
                    >
                      {c.quickBtn}: {acc.username}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <ErsonaBadge dark={false} />
          </section>
        </div>
      </main>
    </div>
  );
}
