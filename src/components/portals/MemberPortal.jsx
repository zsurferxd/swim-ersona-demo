import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  MessageSquare,
  Plus,
  User,
  Users,
} from 'lucide-react';
import { useSwimApp } from '../../context/SwimAppContext';
import { useAppHistory } from '../../hooks/useAppHistory';
import {
  POOL_SCHEDULE_SLOTS,
  POOL_ZONES,
  formatRupiah,
  getDaysRemaining,
  getSwimmerStatus,
} from '../../data/swimSchoolData';
import PortalShell from '../PortalShell';
import ScheduleDayPicker from '../ScheduleDayPicker';
import StatusBadge from '../StatusBadge';
import SwimmerDetailPanel from '../SwimmerDetailPanel';

export default function MemberPortal({ onBackHome, initialPackageId, onClearPendingPackage }) {
  const {
    currentUser,
    isEn,
    packages,
    coaches,
    swimmers,
    attendanceLogs,
    chatMessages,
    registerSwimmer,
    sendChatMessage,
  } = useSwimApp();

  const accountId = currentUser?.accountId || 'ACC-104';
  const mySwimmers = swimmers.filter((s) => s.accountId === accountId);
  const myChats = chatMessages.filter((m) => m.accountId === accountId);

  const { searchParams, setDashboardParams, goBack } = useAppHistory();

  const tabParam = searchParams.get('tab');
  const activeTab =
    tabParam === 'schedule' || tabParam === 'chat' ? tabParam : 'swimmers';
  const viewParam = searchParams.get('view');
  const mobileSubView =
    viewParam === 'register' ? 'register' : viewParam === 'detail' ? 'detail' : 'list';
  const desktopRightMode = viewParam === 'register' ? 'register' : 'detail';
  const selectedSwimmerId = searchParams.get('swimmer') || mySwimmers[0]?.id || null;

  // Registration form
  const [newRelation, setNewRelation] = useState('Anak');
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('7');
  const [newPkgId, setNewPkgId] = useState(initialPackageId || 'reguler');
  const [newDay, setNewDay] = useState('Selasa & Kamis');
  const [newTime, setNewTime] = useState(POOL_SCHEDULE_SLOTS[4]);
  const [newZone, setNewZone] = useState(POOL_ZONES[1]);
  const [newNotes, setNewNotes] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [regSuccess, setRegSuccess] = useState('');

  // Chat state
  const [chatText, setChatText] = useState('');
  const [chatAbout, setChatAbout] = useState(mySwimmers[0]?.name || '');

  useEffect(() => {
    if (initialPackageId) {
      setNewPkgId(initialPackageId);
      setDashboardParams({ tab: null, view: 'register', swimmer: null }, { replace: true });
      onClearPendingPackage?.();
    }
  }, [initialPackageId, onClearPendingPackage, setDashboardParams]);

  const selectedSwimmer =
    mySwimmers.find((s) => s.id === selectedSwimmerId) || mySwimmers[0] || null;
  const selectedNewPkg = packages.find((p) => p.id === newPkgId) || packages[0];

  const handleSelectTab = (tabId) => {
    setDashboardParams({
      tab: tabId === 'swimmers' ? null : tabId,
      view: null,
      swimmer: null,
    });
  };

  const openRegisterFlow = () => {
    setFormErrors({});
    setDashboardParams({ tab: null, view: 'register', swimmer: null });
  };

  const openSwimmerDetail = (swimmerId) => {
    setDashboardParams({ tab: null, view: 'detail', swimmer: swimmerId });
  };

  const handleBackToList = () => {
    goBack('/dashboard');
  };

  const handleRequestScheduleChange = (swimmer) => {
    setChatAbout(swimmer.name);
    setChatText(
      isEn
        ? `Hi Admin, I would like to change the swim schedule for ${swimmer.name} (currently ${swimmer.scheduleDay} ${swimmer.scheduleTime}).`
        : `Halo Admin, saya ingin ganti jadwal renang untuk ${swimmer.name} (saat ini ${swimmer.scheduleDay} ${swimmer.scheduleTime}).`
    );
    setDashboardParams({ tab: 'chat', view: null, swimmer: null });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!newName.trim()) {
      errs.name = isEn ? 'Enter swimmer name.' : 'Isi nama lengkap peserta.';
    }
    const ageNum = Number(newAge);
    if (!ageNum || ageNum < 1 || ageNum > 95) {
      errs.age = isEn ? 'Valid age 1-95.' : 'Usia antara 1-95 tahun.';
    }
    if (!newDay.trim()) {
      errs.day = isEn ? 'Select at least 1 day.' : 'Pilih minimal 1 hari latihan.';
    }
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    const created = registerSwimmer({
      accountId,
      guardianName: currentUser?.displayName || 'Nadia Sari',
      guardianPhone: '0812-0000-0104',
      relationId: newRelation,
      relationEn:
        newRelation === 'Diri Sendiri'
          ? 'Self'
          : newRelation === 'Anak'
          ? 'Child'
          : 'Family',
      name: newName,
      age: ageNum,
      packageId: newPkgId,
      scheduleDay: newDay.trim(),
      scheduleTime: newTime,
      poolZone: newZone,
      notes: newNotes,
    });

    setFormErrors({});
    setNewName('');
    setNewNotes('');
    setDashboardParams({ tab: null, view: 'detail', swimmer: created.id }, { replace: true });
    setRegSuccess(
      isEn
        ? `${created.name} added to your account.`
        : `${created.name} berhasil didaftarkan.`
    );
    setTimeout(() => setRegSuccess(''), 3500);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    sendChatMessage({
      accountId,
      senderRole: 'member',
      senderName: currentUser?.displayName || 'Nadia Sari',
      swimmerName: chatAbout,
      text: chatText,
    });
    setChatText('');
  };

  const navItems = [
    {
      id: 'swimmers',
      label: isEn ? 'Account & Swimmers' : 'Akun & Peserta',
      shortLabel: isEn ? 'Swimmers' : 'Peserta',
      icon: Users,
    },
    {
      id: 'schedule',
      label: isEn ? 'Schedule & History' : 'Jadwal & Riwayat',
      shortLabel: isEn ? 'Schedule' : 'Jadwal',
      icon: Calendar,
    },
    {
      id: 'chat',
      label: isEn ? 'Chat Admin' : 'Chat Admin',
      shortLabel: 'Chat',
      icon: MessageSquare,
      badge: myChats.length,
    },
  ];

  const pageTitle =
    activeTab === 'swimmers'
      ? isEn
        ? 'Family Swimmers'
        : 'Akun & Peserta'
      : activeTab === 'schedule'
      ? isEn
        ? 'Schedule & History'
        : 'Jadwal & Riwayat'
      : isEn
      ? 'Chat Admin'
      : 'Chat Admin';

  const RegistrationForm = (
    <form
      onSubmit={handleRegisterSubmit}
      className="panel-enter rounded-xl border border-zinc-200 bg-white p-5 sm:p-6"
      noValidate
    >
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 pb-4">
        <h2 className="font-display text-xl font-semibold text-[#09090B]">
          {isEn ? 'Register New Swimmer' : 'Daftarkan Member Baru'}
        </h2>
        <button
          type="button"
          onClick={handleBackToList}
          className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-300 px-3 text-sm font-medium text-[#09090B] hover:bg-[#F4F4F5]"
        >
          {isEn ? 'Cancel' : 'Batal'}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-relation" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Relationship' : 'Hubungan'}
          </label>
          <select
            id="reg-relation"
            value={newRelation}
            onChange={(e) => setNewRelation(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
          >
            <option value="Anak">{isEn ? 'Child' : 'Anak'}</option>
            <option value="Diri Sendiri">{isEn ? 'Self' : 'Diri Sendiri'}</option>
            <option value="Pasangan">{isEn ? 'Spouse' : 'Pasangan'}</option>
            <option value="Keluarga">{isEn ? 'Family' : 'Keluarga'}</option>
          </select>
        </div>

        <div>
          <label htmlFor="reg-age" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Age' : 'Usia'}
          </label>
          <input
            id="reg-age"
            type="number"
            min="1"
            max="95"
            value={newAge}
            onChange={(e) => setNewAge(e.target.value)}
            aria-invalid={Boolean(formErrors.age)}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm text-[#09090B]"
          />
          {formErrors.age && <p className="mt-1 text-xs font-medium text-[#B91C1C]">{formErrors.age}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reg-name" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Full Name' : 'Nama Lengkap Peserta'}
          </label>
          <input
            id="reg-name"
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            aria-invalid={Boolean(formErrors.name)}
            placeholder={isEn ? 'Example: Darren Wijaya' : 'Contoh: Darren Pratama'}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
          />
          {formErrors.name && <p className="mt-1 text-xs font-medium text-[#B91C1C]">{formErrors.name}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reg-pkg" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Swim Package' : 'Paket Latihan'}
          </label>
          <select
            id="reg-pkg"
            value={newPkgId}
            onChange={(e) => setNewPkgId(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
          >
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} · {formatRupiah(pkg.price)} · {pkg.totalMeetings}x
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <ScheduleDayPicker
            id="reg-day"
            label={isEn ? 'Preferred Days' : 'Pilihan Hari'}
            value={newDay}
            onChange={(val) => {
              setNewDay(val);
              if (formErrors.day) {
                setFormErrors((prev) => ({ ...prev, day: '' }));
              }
            }}
            isEn={isEn}
            hasError={Boolean(formErrors.day)}
          />
          {formErrors.day && <p className="mt-1 text-xs font-medium text-[#B91C1C]">{formErrors.day}</p>}
        </div>

        <div>
          <label htmlFor="reg-time" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Preferred Time' : 'Pilihan Jam'}
          </label>
          <select
            id="reg-time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm text-[#09090B]"
          >
            {POOL_SCHEDULE_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="reg-zone" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Pool Area' : 'Area Kolam'}
          </label>
          <select
            id="reg-zone"
            value={newZone}
            onChange={(e) => setNewZone(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
          >
            {POOL_ZONES.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reg-notes" className="block text-sm font-semibold text-[#09090B]">
            {isEn ? 'Skill or Health Note' : 'Catatan Peserta'}
          </label>
          <input
            id="reg-notes"
            type="text"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
            placeholder={isEn ? 'Optional note...' : 'Opsional: pemula / pernah les'}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl bg-[#F4F4F5] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#09090B]">
            {selectedNewPkg.name} ·{' '}
            <span className="font-mono text-[#0F766E]">{formatRupiah(selectedNewPkg.price)}</span>
          </p>
          <p className="text-xs text-[#52525B]">
            {selectedNewPkg.totalMeetings}x {isEn ? 'Sessions' : 'Pertemuan'} ·{' '}
            {isEn ? selectedNewPkg.billingRuleEn : selectedNewPkg.billingRuleId}
          </p>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59]"
        >
          {isEn ? 'Save Registration' : 'Daftarkan Sekarang'}
        </button>
      </div>
    </form>
  );

  return (
    <PortalShell
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      pageTitle={pageTitle}
      onBackHome={onBackHome}
    >
      {activeTab === 'swimmers' && (
        <>
          {regSuccess && (
            <div
              role="status"
              className="mb-4 rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5 text-sm font-semibold text-[#047857]"
            >
              {regSuccess}
            </div>
          )}

          {/* MOBILE-FOCUSED SINGLE-PANE FLOW (< lg) */}
          <div className="lg:hidden">
            {mobileSubView === 'list' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#121512] text-[#2DD4BF]">
                      <User className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold text-[#09090B]">
                        {currentUser?.displayName || 'Nadia Sari'}
                      </p>
                      <p className="font-mono text-xs text-[#52525B]">
                        {accountId} · {mySwimmers.length} {isEn ? 'swimmers' : 'peserta'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={openRegisterFlow}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 text-sm font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>{isEn ? 'Add' : 'Daftar'}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {mySwimmers.map((swimmer) => {
                    const pkg = packages.find((p) => p.id === swimmer.packageId) || packages[0];
                    const status = getSwimmerStatus(swimmer);
                    const daysLeft = getDaysRemaining(swimmer.expiresAt);
                    return (
                      <button
                        key={swimmer.id}
                        type="button"
                        onClick={() => openSwimmerDetail(swimmer.id)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-left active:bg-[#F4F4F5]"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <StatusBadge status={status} isEn={isEn} />
                            <span className="text-xs font-medium text-[#52525B]">
                              {isEn ? swimmer.relationEn : swimmer.relationId}
                            </span>
                          </div>
                          <h2 className="mt-2 truncate font-display text-lg font-semibold text-[#09090B]">
                            {swimmer.name}
                          </h2>
                          <p className="mt-0.5 text-xs font-medium text-[#52525B]">
                            {pkg.name} ·{' '}
                            <span className="font-mono font-semibold text-[#09090B]">
                              {swimmer.remainingMeetings}/{swimmer.totalMeetings}{' '}
                              {isEn ? 'sessions' : 'sesi'}
                            </span>{' '}
                            · {daysLeft >= 0 ? `${daysLeft}h` : 'Exp'}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 shrink-0 text-[#52525B]" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {mobileSubView === 'register' && RegistrationForm}

            {mobileSubView === 'detail' && selectedSwimmer && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleBackToList}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 text-sm font-semibold text-[#09090B]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'All Swimmers' : 'Semua Peserta'}</span>
                </button>
                <SwimmerDetailPanel
                  key={selectedSwimmer.id}
                  swimmer={selectedSwimmer}
                  mode="member"
                  onRequestScheduleChange={handleRequestScheduleChange}
                />
              </div>
            )}
          </div>

          {/* DISTINCT DESKTOP MASTER-DETAIL WORKSPACE (>= lg) */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#121512] text-[#2DD4BF]">
                    <User className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#09090B]">
                      {currentUser?.displayName || 'Nadia Sari'}
                    </h2>
                    <p className="font-mono text-xs text-[#52525B]">
                      {accountId} · {mySwimmers.length} {isEn ? 'swimmers' : 'peserta'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openRegisterFlow}
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" strokeWidth={2} />
                  <span>{isEn ? 'Register New Swimmer' : 'Daftarkan Member Baru'}</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {mySwimmers.map((swimmer) => {
                  const pkg = packages.find((p) => p.id === swimmer.packageId) || packages[0];
                  const status = getSwimmerStatus(swimmer);
                  const active =
                    desktopRightMode === 'detail' && selectedSwimmer?.id === swimmer.id;
                  return (
                    <button
                      key={swimmer.id}
                      type="button"
                      onClick={() => openSwimmerDetail(swimmer.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#0F766E]'
                          : 'border-zinc-200 bg-white hover:border-zinc-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#0F766E]">
                          {swimmer.id}
                        </span>
                        <StatusBadge status={status} isEn={isEn} />
                      </div>
                      <p className="mt-2 font-display text-lg font-semibold text-[#09090B]">
                        {swimmer.name}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-xs text-[#52525B]">
                        <span>{pkg.name}</span>
                        <span className="font-mono font-semibold text-[#09090B]">
                          {swimmer.remainingMeetings}/{swimmer.totalMeetings}{' '}
                          {isEn ? 'left' : 'sisa'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              {desktopRightMode === 'register' ? (
                RegistrationForm
              ) : selectedSwimmer ? (
                <SwimmerDetailPanel
                  key={selectedSwimmer.id}
                  swimmer={selectedSwimmer}
                  mode="member"
                  onRequestScheduleChange={handleRequestScheduleChange}
                />
              ) : null}
            </div>
          </div>
        </>
      )}

      {activeTab === 'schedule' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5">
            <h2 className="font-display text-lg font-semibold text-[#09090B]">
              {isEn ? 'Active Weekly Schedules' : 'Jadwal Latihan Aktif'}
            </h2>
            <div className="mt-4 divide-y divide-zinc-200">
              {mySwimmers.map((s) => {
                const coach = coaches.find((c) => c.id === s.coachId);
                return (
                  <div key={s.id} className="py-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#09090B]">{s.name}</p>
                        <p className="mt-0.5 text-sm text-[#52525B]">
                          {s.scheduleDay} · <span className="font-mono">{s.scheduleTime}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-[#0F766E]">
                          {coach ? coach.name : isEn ? 'Pending coach' : 'Menunggu coach'} · {s.poolZone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRequestScheduleChange(s)}
                        className="min-h-[40px] shrink-0 rounded-lg border border-zinc-300 px-3 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
                      >
                        {isEn ? 'Request Change' : 'Minta Ganti'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
              <h2 className="font-display text-lg font-semibold text-[#09090B]">
                {isEn ? 'Session History' : 'Riwayat Pertemuan'}
              </h2>
            </div>

            <div className="mt-4 divide-y divide-zinc-200">
              {attendanceLogs
                .filter((log) => mySwimmers.some((s) => s.id === log.swimmerId))
                .map((log) => {
                  const sw = mySwimmers.find((s) => s.id === log.swimmerId);
                  return (
                    <div key={log.id} className="py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[#09090B]">{sw?.name}</span>
                        <span className="font-mono text-xs text-[#52525B] tabular-nums">
                          {log.date} · {log.time}
                        </span>
                        <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-xs font-semibold text-[#047857]">
                          {log.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#52525B]">{log.notes}</p>
                    </div>
                  );
                })}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'chat' && (
        <section className="mx-auto max-w-3xl rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold text-[#09090B]">
              {isEn ? 'Admin Chat' : 'Chat Admin Kolam'}
            </h2>
            <span className="font-mono text-xs text-[#52525B]">{accountId}</span>
          </div>

          <div className="mt-4 max-h-[380px] space-y-3 overflow-y-auto rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4">
            {myChats.length === 0 ? (
              <p className="text-sm text-[#52525B]">
                {isEn ? 'Ask admin about schedule changes or payments.' : 'Kirim pesan ke admin untuk ganti jadwal atau pembayaran.'}
              </p>
            ) : (
              myChats.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] rounded-xl p-3.5 text-sm ${
                    msg.senderRole === 'member'
                      ? 'ml-auto bg-[#0F766E] text-white'
                      : 'mr-auto border border-zinc-200 bg-white text-[#09090B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-xs opacity-90">
                    <span className="font-semibold">
                      {msg.senderName} {msg.swimmerName ? `· ${msg.swimmerName}` : ''}
                    </span>
                    <span className="font-mono tabular-nums">{msg.timestamp}</span>
                  </div>
                  <p className="mt-1.5 leading-relaxed">{msg.text}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSendChat} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <div className="sm:w-44">
              <label htmlFor="chat-swimmer-topic" className="sr-only">
                {isEn ? 'Swimmer' : 'Peserta'}
              </label>
              <select
                id="chat-swimmer-topic"
                value={chatAbout}
                onChange={(e) => setChatAbout(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
              >
                {mySwimmers.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <label htmlFor="member-chat-input" className="sr-only">
              {isEn ? 'Message' : 'Pesan'}
            </label>
            <input
              id="member-chat-input"
              type="text"
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              placeholder={
                isEn ? 'Write message or schedule request...' : 'Tulis pesan atau minta ganti jadwal...'
              }
              className="min-h-[48px] flex-1 rounded-lg border border-zinc-300 bg-white px-4 text-sm text-[#09090B]"
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#121512] px-5 text-sm font-semibold text-white hover:bg-[#0F766E]"
            >
              {isEn ? 'Send' : 'Kirim'}
            </button>
          </form>
        </section>
      )}
    </PortalShell>
  );
}
