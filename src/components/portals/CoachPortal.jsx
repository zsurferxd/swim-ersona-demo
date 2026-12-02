import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Search,
  Users,
} from 'lucide-react';
import { useSwimApp } from '../../context/SwimAppContext';
import { useAppHistory } from '../../hooks/useAppHistory';
import { getSwimmerStatus } from '../../data/swimSchoolData';
import PortalShell from '../PortalShell';
import StatusBadge from '../StatusBadge';

export default function CoachPortal({ onBackHome }) {
  const {
    currentUser,
    isEn,
    coaches,
    swimmers,
    packages,
    attendanceLogs,
    recordAttendance,
  } = useSwimApp();

  const { searchParams, setDashboardParams, goBack } = useAppHistory();

  const [activeCoachId, setActiveCoachId] = useState(currentUser?.coachId || 'COACH-01');
  const activeTab = searchParams.get('tab') === 'history' ? 'history' : 'roster';
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all');

  const activeCoach = coaches.find((c) => c.id === activeCoachId) || coaches[0];
  const assignedSwimmers = swimmers.filter((s) => s.coachId === activeCoachId);

  const selectedSwimmerId = searchParams.get('swimmer') || assignedSwimmers[0]?.id || null;
  const mobileCheckinOpen = searchParams.get('view') === 'checkin';

  const handleSelectTab = (tabId) => {
    setDashboardParams({
      tab: tabId === 'roster' ? null : tabId,
      view: null,
      swimmer: null,
    });
  };

  const [absenStatus, setAbsenStatus] = useState('Hadir');
  const [absenDate, setAbsenDate] = useState('2026-12-01');
  const [absenNotes, setAbsenNotes] = useState('');
  const [feedback, setFeedback] = useState(null);

  const visibleSwimmers = assignedSwimmers.filter((s) => {
    const status = getSwimmerStatus(s);
    if (filterMode === 'low' && status === 'Aktif') return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q) ||
      s.scheduleDay.toLowerCase().includes(q)
    );
  });

  const selectedSwimmer =
    assignedSwimmers.find((s) => s.id === selectedSwimmerId) || visibleSwimmers[0] || null;
  const coachLogs = attendanceLogs.filter((l) => l.coachId === activeCoachId);

  const handleSaveAttendance = (swimmer) => {
    if (!swimmer) return;
    const res = recordAttendance(swimmer.id, {
      date: absenDate,
      time: swimmer.scheduleTime,
      status: absenStatus,
      coachId: activeCoachId,
      recordedBy: activeCoach.name,
      notes: absenNotes,
    });

    if (!res.ok) {
      setFeedback({
        ok: false,
        text: isEn
          ? 'Quota is 0. Ask admin to renew package.'
          : 'Sisa pertemuan 0. Minta admin perpanjang paket.',
      });
      return;
    }

    setAbsenNotes('');
    if (mobileCheckinOpen) {
      goBack('/dashboard');
    }
    setFeedback({
      ok: true,
      text: isEn
        ? `Attendance saved for ${swimmer.name}.`
        : `Absensi ${swimmer.name} tersimpan.`,
    });
    setTimeout(() => setFeedback(null), 3200);
  };

  const navItems = [
    {
      id: 'roster',
      label: isEn ? 'Schedule & Check-In' : 'Murid & Absen',
      shortLabel: isEn ? 'Schedule' : 'Jadwal',
      icon: Users,
      badge: assignedSwimmers.length,
    },
    {
      id: 'history',
      label: isEn ? 'Teaching Log' : 'Riwayat Mengajar',
      shortLabel: isEn ? 'History' : 'Riwayat',
      icon: Clock,
    },
  ];

  const CheckInPanel = selectedSwimmer && (
    <div className="panel-enter rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#0F766E]">
            {selectedSwimmer.id} ·{' '}
            {packages.find((p) => p.id === selectedSwimmer.packageId)?.name}
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#09090B]">
            {selectedSwimmer.name}
          </h2>
          <p className="mt-0.5 text-sm text-[#52525B]">
            {selectedSwimmer.scheduleDay} ·{' '}
            <span className="font-mono font-medium">{selectedSwimmer.scheduleTime}</span>
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#0F766E]">{selectedSwimmer.poolZone}</p>
        </div>

        <div className="rounded-lg bg-[#F4F4F5] px-3 py-2 text-right">
          <p className="text-xs text-[#52525B]">{isEn ? 'Remaining' : 'Sisa Sesi'}</p>
          <p className="font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
            {selectedSwimmer.remainingMeetings}
            <span className="text-sm text-[#52525B]">/{selectedSwimmer.totalMeetings}</span>
          </p>
        </div>
      </div>

      <p className="mt-4 rounded-lg bg-[#F4F4F5] p-3 text-xs text-[#09090B]">
        <span className="font-semibold">{isEn ? 'Focus:' : 'Fokus:'}</span> {selectedSwimmer.notes}
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#09090B]">
            {isEn ? 'Attendance Status' : 'Pilih Kehadiran'}
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              { value: 'Hadir', label: isEn ? 'Present' : 'Hadir' },
              { value: 'Izin', label: isEn ? 'Excused' : 'Izin' },
              { value: 'Alpa', label: isEn ? 'Absent' : 'Alpa' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAbsenStatus(opt.value)}
                aria-pressed={absenStatus === opt.value}
                className={`min-h-[44px] rounded-lg border text-sm font-semibold transition-colors ${
                  absenStatus === opt.value
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-zinc-300 bg-white text-[#09090B] hover:bg-[#F4F4F5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="coach-att-date" className="block text-xs font-semibold text-[#09090B]">
            {isEn ? 'Date' : 'Tanggal'}
          </label>
          <input
            id="coach-att-date"
            type="date"
            value={absenDate}
            onChange={(e) => setAbsenDate(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm text-[#09090B]"
          />
        </div>

        <div>
          <label htmlFor="coach-att-note" className="block text-xs font-semibold text-[#09090B]">
            {isEn ? 'Progress Note' : 'Catatan Kemajuan'}
          </label>
          <input
            id="coach-att-note"
            type="text"
            value={absenNotes}
            onChange={(e) => setAbsenNotes(e.target.value)}
            placeholder={
              isEn ? 'Example: 25m freestyle breathing stable' : 'Contoh: napas gaya bebas stabil'
            }
            className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
          />
        </div>

        <button
          type="button"
          onClick={() => handleSaveAttendance(selectedSwimmer)}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#121512] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
        >
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
          <span>{isEn ? 'Save Attendance' : 'Simpan Absensi'}</span>
        </button>
      </div>

      {/* RECENT LOGS FOR THIS SWIMMER */}
      <div className="mt-5 border-t border-zinc-200 pt-4">
        <p className="text-xs font-semibold text-[#52525B]">
          {isEn ? 'Recent Notes' : 'Catatan Terakhir'}
        </p>
        <div className="mt-2 space-y-2">
          {attendanceLogs
            .filter((l) => l.swimmerId === selectedSwimmer.id)
            .slice(0, 3)
            .map((l) => (
              <div key={l.id} className="rounded-lg bg-[#F4F4F5] p-2.5 text-xs">
                <p className="font-mono font-semibold text-[#09090B]">
                  {l.date} · {l.status}
                </p>
                <p className="mt-0.5 text-[#52525B]">{l.notes}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  return (
    <PortalShell
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      pageTitle={
        activeTab === 'roster'
          ? isEn
            ? 'Coach Schedule'
            : 'Jadwal Mengajar'
          : isEn
          ? 'Teaching Log'
          : 'Riwayat Mengajar'
      }
      onBackHome={onBackHome}
    >
      {/* COMPACT COACH BAR */}
      <div className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#09090B]">{activeCoach.name}</h2>
          <p className="text-xs font-medium text-[#0F766E]">{activeCoach.poolZone}</p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="coach-preview-select" className="sr-only">
            {isEn ? 'Switch Coach' : 'Pilih Coach'}
          </label>
          <select
            id="coach-preview-select"
            value={activeCoachId}
            onChange={(e) => {
              setActiveCoachId(e.target.value);
              setDashboardParams({ tab: null, view: null, swimmer: null }, { replace: true });
            }}
            className="min-h-[44px] rounded-lg border border-zinc-300 bg-white px-3 text-sm font-semibold text-[#09090B]"
          >
            {coaches.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mb-4 flex items-center gap-2 rounded-xl border p-3.5 text-sm font-semibold ${
            feedback.ok
              ? 'border-emerald-200 bg-[#ECFDF5] text-[#047857]'
              : 'border-red-200 bg-[#FEF2F2] text-[#B91C1C]'
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback.text}</span>
        </div>
      )}

      {activeTab === 'roster' && (
        <>
          {/* MOBILE-FIRST POOLSIDE CARDS (< lg) */}
          <div className="lg:hidden">
            {!mobileCheckinOpen ? (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFilterMode('all')}
                    className={`min-h-[44px] flex-1 rounded-lg text-sm font-semibold ${
                      filterMode === 'all'
                        ? 'bg-[#121512] text-white'
                        : 'border border-zinc-300 bg-white text-[#09090B]'
                    }`}
                  >
                    {isEn ? `All (${assignedSwimmers.length})` : `Semua (${assignedSwimmers.length})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode('low')}
                    className={`min-h-[44px] flex-1 rounded-lg text-sm font-semibold ${
                      filterMode === 'low'
                        ? 'bg-[#121512] text-white'
                        : 'border border-zinc-300 bg-white text-[#09090B]'
                    }`}
                  >
                    {isEn ? 'Low Quota' : 'Hampir Habis'}
                  </button>
                </div>

                <div className="space-y-3">
                  {visibleSwimmers.map((swimmer) => {
                    const pkg = packages.find((p) => p.id === swimmer.packageId);
                    const status = getSwimmerStatus(swimmer);
                    return (
                      <article
                        key={swimmer.id}
                        className="rounded-xl border border-zinc-200 bg-white p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-[#F0FDFA] px-2 py-0.5 text-xs font-semibold text-[#115E59]">
                                {pkg?.name}
                              </span>
                              <StatusBadge status={status} isEn={isEn} />
                            </div>
                            <h3 className="mt-2 font-display text-lg font-semibold text-[#09090B]">
                              {swimmer.name}
                            </h3>
                            <p className="text-xs font-medium text-[#52525B]">
                              {swimmer.scheduleDay} ·{' '}
                              <span className="font-mono font-semibold text-[#09090B]">
                                {swimmer.scheduleTime}
                              </span>
                            </p>
                          </div>
                          <span className="font-mono text-lg font-semibold text-[#09090B] tabular-nums">
                            {swimmer.remainingMeetings}/{swimmer.totalMeetings}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-200 pt-3">
                          <span className="text-xs text-[#0F766E] truncate">{swimmer.poolZone}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setDashboardParams({
                                tab: null,
                                view: 'checkin',
                                swimmer: swimmer.id,
                              })
                            }
                            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white"
                          >
                            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                            <span>{isEn ? 'Check-In' : 'Isi Absen'}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => goBack('/dashboard')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 text-sm font-semibold text-[#09090B]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{isEn ? 'Back to List' : 'Kembali ke Daftar'}</span>
                </button>
                {CheckInPanel}
              </div>
            )}
          </div>

          {/* DISTINCT DESKTOP 2-COLUMN SPLIT DESK (>= lg) */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#52525B]"
                    aria-hidden="true"
                  />
                  <label htmlFor="coach-search" className="sr-only">
                    {isEn ? 'Search swimmers' : 'Cari murid'}
                  </label>
                  <input
                    id="coach-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isEn ? 'Search name or day...' : 'Cari nama murid atau hari...'}
                    className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-4 text-sm text-[#09090B]"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFilterMode('all')}
                    className={`min-h-[44px] rounded-lg px-4 text-sm font-medium ${
                      filterMode === 'all'
                        ? 'bg-[#121512] text-white'
                        : 'border border-zinc-300 bg-white text-[#09090B]'
                    }`}
                  >
                    {isEn ? 'All' : 'Semua'} ({assignedSwimmers.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode('low')}
                    className={`min-h-[44px] rounded-lg px-4 text-sm font-medium ${
                      filterMode === 'low'
                        ? 'bg-[#121512] text-white'
                        : 'border border-zinc-300 bg-white text-[#09090B]'
                    }`}
                  >
                    {isEn ? 'Low / Expired' : 'Hampir Habis'}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {visibleSwimmers.length === 0 ? (
                  <p className="p-6 text-center text-sm text-[#52525B]">
                    {isEn ? 'No swimmers match.' : 'Tidak ada murid ditemukan.'}
                  </p>
                ) : (
                  visibleSwimmers.map((swimmer) => {
                    const pkg = packages.find((p) => p.id === swimmer.packageId);
                    const status = getSwimmerStatus(swimmer);
                    const isSelected = selectedSwimmer?.id === swimmer.id;
                    return (
                      <button
                        key={swimmer.id}
                        type="button"
                        onClick={() => setDashboardParams({ tab: null, swimmer: swimmer.id })}
                        className={`flex w-full items-center justify-between gap-4 p-4 text-left transition-colors ${
                          isSelected ? 'bg-[#F0FDFA]' : 'hover:bg-[#F4F4F5]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-[#0F766E]">
                              {swimmer.id}
                            </span>
                            <span className="font-semibold text-[#09090B]">{swimmer.name}</span>
                            <span className="rounded bg-[#F4F4F5] px-2 py-0.5 text-xs font-medium text-[#09090B]">
                              {pkg?.name}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#52525B]">
                            {swimmer.scheduleDay} ·{' '}
                            <span className="font-mono font-medium">{swimmer.scheduleTime}</span> ·{' '}
                            {swimmer.poolZone}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-mono text-sm font-semibold text-[#09090B] tabular-nums">
                            {swimmer.remainingMeetings}/{swimmer.totalMeetings}
                          </span>
                          <StatusBadge status={status} isEn={isEn} />
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">{CheckInPanel}</div>
          </div>
        </>
      )}

      {activeTab === 'history' && (
        <section className="rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-[#09090B]">
            {isEn ? 'Completed Sessions' : 'Riwayat Absensi'}
          </h2>
          {coachLogs.length === 0 ? (
            <p className="mt-3 text-sm text-[#52525B]">
              {isEn ? 'No logs yet.' : 'Belum ada riwayat absensi.'}
            </p>
          ) : (
            <div className="mt-3 divide-y divide-zinc-200">
              {coachLogs.map((log) => {
                const sw = swimmers.find((s) => s.id === log.swimmerId);
                return (
                  <div key={log.id} className="py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#09090B]">{sw?.name || log.swimmerId}</span>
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
          )}
        </section>
      )}
    </PortalShell>
  );
}
