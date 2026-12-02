import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  ChevronRight,
  ClipboardList,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSwimApp } from '../../context/SwimAppContext';
import { useAppHistory } from '../../hooks/useAppHistory';
import { getSwimmerStatus } from '../../data/swimSchoolData';
import PortalShell from '../PortalShell';
import StatusBadge from '../StatusBadge';
import SwimmerDetailPanel from '../SwimmerDetailPanel';

export function StaffWorkspace({ activeView }) {
  const {
    currentUser,
    isEn,
    swimmers,
    packages,
    coaches,
    attendanceLogs,
    chatMessages,
    assignCoachToSwimmer,
    recordAttendance,
    sendChatMessage,
  } = useSwimApp();

  const { searchParams, setDashboardParams, goBack } = useAppHistory();
  const [statusFilter, setStatusFilter] = useState('Aktif');
  const [packageFilter, setPackageFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const selectedSwimmerId = searchParams.get('swimmer');

  const coachParam = searchParams.get('coach');
  const [coachLogFilter, setCoachLogFilter] = useState('all');

  const [quickSwimmerId, setQuickSwimmerId] = useState(swimmers[0]?.id || '');
  const [quickStatus, setQuickStatus] = useState('Hadir');
  const [quickNotes, setQuickNotes] = useState('');
  const [quickNotice, setQuickNotice] = useState(null);

  const [activeAccountId, setActiveAccountId] = useState('ACC-104');
  const [replyText, setReplyText] = useState('');

  const lowOrExpiring = swimmers.filter((s) => getSwimmerStatus(s) === 'Hampir Habis');
  const unassignedSwimmers = swimmers.filter((s) => !s.coachId);
  const activeCount = swimmers.filter((s) => getSwimmerStatus(s) === 'Aktif').length;
  const expiredCount = swimmers.filter((s) => getSwimmerStatus(s) === 'Expired').length;

  const filteredSwimmers = swimmers.filter((s) => {
    const st = getSwimmerStatus(s);
    if (statusFilter === 'Aktif' && st !== 'Aktif') return false;
    if (statusFilter === 'Hampir Habis' && st !== 'Hampir Habis') return false;
    if (statusFilter === 'Unassigned' && s.coachId) return false;
    if (statusFilter === 'Expired' && st !== 'Expired') return false;
    if (packageFilter !== 'all' && s.packageId !== packageFilter) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q) ||
      s.guardianName.toLowerCase().includes(q)
    );
  });

  const groupedByPackage = packages
    .map((pkg) => ({
      pkg,
      items: filteredSwimmers.filter((s) => s.packageId === pkg.id),
    }))
    .filter((group) => group.items.length > 0);

  const selectedSwimmer = swimmers.find((s) => s.id === selectedSwimmerId) || null;
  const accountThreads = Array.from(
    new Set([...chatMessages.map((m) => m.accountId), ...swimmers.map((s) => s.accountId)])
  );

  const roleLabel = currentUser?.role === 'owner' ? 'Owner' : 'Staf';

  const handleQuickAttendance = (e) => {
    e.preventDefault();
    const sw = swimmers.find((s) => s.id === quickSwimmerId);
    if (!sw) return;
    const res = recordAttendance(sw.id, {
      date: '2026-12-01',
      time: sw.scheduleTime,
      status: quickStatus,
      coachId: sw.coachId || 'COACH-01',
      recordedBy: `${currentUser?.displayName || 'Admin'} · ${roleLabel}`,
      notes: quickNotes,
    });
    if (!res.ok) {
      setQuickNotice({
        ok: false,
        text: isEn ? 'Quota is 0. Renew package first.' : 'Kuota 0. Perpanjang paket dulu.',
      });
      return;
    }
    setQuickNotes('');
    setQuickNotice({
      ok: true,
      text: isEn ? `Logged for ${sw.name}.` : `Absen ${sw.name} tersimpan.`,
    });
    setTimeout(() => setQuickNotice(null), 2400);
  };

  const handleReplyChat = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    sendChatMessage({
      accountId: activeAccountId,
      senderRole: currentUser?.role || 'staf',
      senderName: `${currentUser?.displayName || 'Rina Amelia'} · ${roleLabel}`,
      swimmerName: '',
      text: replyText,
    });
    setReplyText('');
  };

  const openSwimmerDetail = (swimmerId) => {
    setDashboardParams({ tab: 'members', coach: null, swimmer: swimmerId });
  };

  const closeSwimmerDetail = () => {
    goBack(activeView === 'members' ? '/dashboard' : `/dashboard?tab=${activeView}`);
  };

  if (activeView === 'members') {
    if (selectedSwimmer) {
      return (
        <div className="space-y-4">
          <button
            type="button"
            onClick={closeSwimmerDetail}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 text-sm font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Back to Members' : 'Kembali ke Daftar Member'}</span>
          </button>

          <SwimmerDetailPanel
            key={selectedSwimmer.id}
            swimmer={selectedSwimmer}
            mode="staff"
            onClose={closeSwimmerDetail}
          />
        </div>
      );
    }

    return (
      <div className="space-y-5">
        {(lowOrExpiring.length > 0 || unassignedSwimmers.length > 0) && (
          <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-[#09090B]">
                  {isEn ? 'Needs Action' : 'Perlu Tindakan'}
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-[#52525B] tabular-nums">
                {unassignedSwimmers.length + lowOrExpiring.length}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {unassignedSwimmers.map((s) => (
                <div
                  key={`un-${s.id}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#0F766E]/30 bg-[#F0FDFA] p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#09090B]">{s.name}</p>
                    <p className="text-xs font-medium text-[#115E59]">
                      {isEn ? 'Needs Coach' : 'Belum Assign'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openSwimmerDetail(s.id)}
                    className="min-h-[40px] rounded-md bg-[#0F766E] px-3 text-xs font-semibold text-white hover:bg-[#115E59]"
                  >
                    Assign
                  </button>
                </div>
              ))}
              {lowOrExpiring.map((s) => (
                <div
                  key={`low-${s.id}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-[#FFFBEB] p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#09090B]">{s.name}</p>
                    <p className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                      {isEn ? `${s.remainingMeetings} left` : `Sisa ${s.remainingMeetings} sesi`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openSwimmerDetail(s.id)}
                    className="min-h-[40px] rounded-md bg-[#121512] px-3 text-xs font-semibold text-white hover:bg-[#0F766E]"
                  >
                    Detail
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FILTER & SEARCH CONTROLS */}
        <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#52525B]"
                aria-hidden="true"
              />
              <label htmlFor="staff-member-search" className="sr-only">
                {isEn ? 'Search swimmers' : 'Cari peserta'}
              </label>
              <input
                id="staff-member-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? 'Search name or code...' : 'Cari nama atau kode SWM...'}
                className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-4 text-sm text-[#09090B]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'Aktif', label: `${isEn ? 'Active' : 'Aktif'} ${activeCount}` },
                {
                  key: 'Hampir Habis',
                  label: `${isEn ? 'Low' : 'Hampir Habis'} ${lowOrExpiring.length}`,
                },
                {
                  key: 'Unassigned',
                  label: `${isEn ? 'No Coach' : 'Belum Assign'} ${unassignedSwimmers.length}`,
                },
                { key: 'Expired', label: `Expired ${expiredCount}` },
                { key: 'Semua', label: `${isEn ? 'All' : 'Semua'} ${swimmers.length}` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`min-h-[44px] rounded-lg px-3 text-xs font-semibold transition-colors sm:text-sm ${
                    statusFilter === tab.key
                      ? 'bg-[#121512] text-white'
                      : 'border border-zinc-300 bg-white text-[#09090B] hover:bg-[#F4F4F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-200 pt-3">
            <span className="mr-1 text-xs font-semibold text-[#52525B]">
              {isEn ? 'Package:' : 'Paket:'}
            </span>
            <button
              type="button"
              onClick={() => setPackageFilter('all')}
              className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                packageFilter === 'all'
                  ? 'bg-[#0F766E] text-white'
                  : 'border border-zinc-200 bg-[#F4F4F5] text-[#09090B] hover:border-zinc-300'
              }`}
            >
              {isEn ? 'All Packages' : 'Semua Paket'}
            </button>
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setPackageFilter(pkg.id)}
                className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                  packageFilter === pkg.id
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-zinc-200 bg-[#F4F4F5] text-[#09090B] hover:border-zinc-300'
                }`}
              >
                {pkg.name}
              </button>
            ))}
          </div>
        </div>

        {/* GROUPED BY PACKAGE */}
        {groupedByPackage.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-[#52525B]">
            {isEn ? 'No swimmers match current filter.' : 'Tidak ada peserta yang sesuai filter.'}
          </div>
        ) : (
          <div className="space-y-4">
            {groupedByPackage.map(({ pkg, items }) => (
              <section
                key={pkg.id}
                aria-label={pkg.name}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-[#F4F4F5] px-4 py-3 sm:px-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-base font-semibold text-[#09090B]">
                      {pkg.name}
                    </h2>
                    <span className="text-xs text-[#52525B]">
                      {isEn ? pkg.ratioEn : pkg.ratioId} ·{' '}
                      <span className="font-mono font-semibold text-[#09090B]">
                        {pkg.totalMeetings}x
                      </span>
                    </span>
                  </div>
                  <span className="rounded-md bg-[#121512] px-2.5 py-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                    {items.length} {isEn ? 'swimmers' : 'peserta'}
                  </span>
                </div>

                {/* MOBILE CARDS (< md) */}
                <div className="space-y-3 p-4 md:hidden">
                  {items.map((swimmer) => {
                    const coach = coaches.find((c) => c.id === swimmer.coachId);
                    const status = getSwimmerStatus(swimmer);
                    return (
                      <div
                        key={swimmer.id}
                        className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-semibold text-[#0F766E]">
                              {swimmer.id}
                            </span>
                            <p className="mt-1 font-display text-base font-semibold text-[#09090B]">
                              {swimmer.name}
                            </p>
                            <p className="text-xs text-[#52525B]">
                              {coach ? coach.name : isEn ? 'No coach' : 'Belum assign'} ·{' '}
                              {swimmer.scheduleDay}
                            </p>
                          </div>
                          <StatusBadge status={status} isEn={isEn} />
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-zinc-200 pt-2.5">
                          <span className="font-mono text-xs font-semibold text-[#09090B] tabular-nums">
                            {swimmer.remainingMeetings}/{swimmer.totalMeetings}{' '}
                            {isEn ? 'sessions' : 'sesi'}
                          </span>
                          <button
                            type="button"
                            onClick={() => openSwimmerDetail(swimmer.id)}
                            className="min-h-[40px] rounded-lg bg-[#121512] px-3.5 text-xs font-semibold text-white hover:bg-[#0F766E]"
                          >
                            {isEn ? 'Sessions & Manage' : 'Pertemuan & Atur'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* DESKTOP TABLE (md+) */}
                <div className="hidden overflow-x-auto px-5 py-2 md:block">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-200 text-xs font-semibold text-[#52525B]">
                        <th className="py-3 pr-3">{isEn ? 'Code' : 'Kode'}</th>
                        <th className="py-3 pr-3">{isEn ? 'Swimmer' : 'Peserta'}</th>
                        <th className="py-3 pr-3">{isEn ? 'Coach & Slot' : 'Coach & Jadwal'}</th>
                        <th className="py-3 pr-3">{isEn ? 'Sessions' : 'Pertemuan'}</th>
                        <th className="py-3 pr-3">Expired</th>
                        <th className="py-3 pr-3">Status</th>
                        <th className="py-3 text-right">{isEn ? 'Action' : 'Aksi'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {items.map((swimmer) => {
                        const coach = coaches.find((c) => c.id === swimmer.coachId);
                        const status = getSwimmerStatus(swimmer);

                        return (
                          <tr key={swimmer.id} className="hover:bg-[#F4F4F5]/70">
                            <td className="py-3.5 pr-3 font-mono text-xs font-semibold text-[#09090B]">
                              {swimmer.id}
                            </td>
                            <td className="py-3.5 pr-3">
                              <p className="font-semibold text-[#09090B]">{swimmer.name}</p>
                              <p className="text-xs text-[#52525B]">{swimmer.guardianName}</p>
                            </td>
                            <td className="py-3.5 pr-3">
                              <p
                                className={`text-xs font-semibold ${
                                  coach ? 'text-[#09090B]' : 'text-[#B45309]'
                                }`}
                              >
                                {coach ? coach.name : isEn ? 'Unassigned' : 'Belum Assign'}
                              </p>
                              <p className="text-xs text-[#52525B]">
                                {swimmer.scheduleDay} · {swimmer.scheduleTime}
                              </p>
                            </td>
                            <td className="py-3.5 pr-3 font-mono font-semibold text-[#09090B] tabular-nums">
                              {swimmer.remainingMeetings}/{swimmer.totalMeetings}
                            </td>
                            <td className="py-3.5 pr-3 font-mono text-xs text-[#52525B] tabular-nums">
                              {swimmer.expiresAt}
                            </td>
                            <td className="py-3.5 pr-3">
                              <StatusBadge status={status} isEn={isEn} />
                            </td>
                            <td className="py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => openSwimmerDetail(swimmer.id)}
                                className="inline-flex min-h-[40px] items-center rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-[#09090B] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
                              >
                                {isEn ? 'Sessions & Manage' : 'Pertemuan & Atur'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (activeView === 'coaches') {
    const selectedCoach =
      coaches.find((c) => c.id === coachParam) || coaches[0] || null;
    const isMobileDetailOpen = Boolean(coachParam && coaches.some((c) => c.id === coachParam));

    const coachRoster = selectedCoach
      ? swimmers.filter((s) => s.coachId === selectedCoach.id)
      : [];
    const coachAllLogs = selectedCoach
      ? attendanceLogs.filter((l) => l.coachId === selectedCoach.id)
      : [];
    const filteredCoachLogs = coachAllLogs.filter((l) =>
      coachLogFilter === 'all' ? true : l.status === coachLogFilter
    );

    const presentCount = coachAllLogs.filter((l) => l.status === 'Hadir').length;
    const otherCount = coachAllLogs.filter((l) => l.status !== 'Hadir').length;

    const CoachDetailPanel = selectedCoach && (
      <div className="panel-enter space-y-5">
        {/* COACH PROFILE & ACTIVITY SUMMARY */}
        <section className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 pb-4">
            <div>
              <span className="rounded bg-[#121512] px-2 py-0.5 font-mono text-xs font-semibold text-[#2DD4BF]">
                {selectedCoach.id}
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#09090B]">
                {selectedCoach.name}
              </h2>
              <p className="mt-0.5 text-sm text-[#52525B]">
                {isEn ? selectedCoach.specialtyEn : selectedCoach.specialtyId}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-lg bg-[#F4F4F5] p-3 text-[#09090B]">
              <MapPin className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
              <span className="font-medium">{selectedCoach.poolZone}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-[#F4F4F5] p-3 text-[#09090B]">
              <Calendar className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
              <span className="font-medium">{selectedCoach.activeDays}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-[#F4F4F5] p-3 text-[#09090B]">
              <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
              <span className="font-mono font-semibold">{selectedCoach.phoneDemo}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-3.5">
              <p className="text-xs font-medium text-[#52525B]">
                {isEn ? 'Assigned Swimmers' : 'Murid Dipegang'}
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
                {coachRoster.length}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-3.5">
              <p className="text-xs font-medium text-[#52525B]">
                {isEn ? 'Logged Sessions' : 'Total Aktivitas'}
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
                {coachAllLogs.length}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5">
              <p className="text-xs font-medium text-[#047857]">
                {isEn ? 'Present Logs' : 'Sesi Hadir'}
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#047857] tabular-nums">
                {presentCount}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
              <p className="text-xs font-medium text-[#52525B]">
                {isEn ? 'Excused / Absent' : 'Izin / Alpa'}
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
                {otherCount}
              </p>
            </div>
          </div>
        </section>

        {/* ASSIGNED SWIMMERS GROUP */}
        <section className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-[#09090B]">
              {isEn ? 'Swimmers Under This Coach' : 'Daftar Murid yang Dipegang'}
            </h3>
            <span className="rounded-md bg-[#F0FDFA] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#115E59] tabular-nums">
              {coachRoster.length}
            </span>
          </div>

          {coachRoster.length === 0 ? (
            <p className="mt-3 rounded-lg bg-[#F4F4F5] p-4 text-sm text-[#52525B]">
              {isEn ? 'No swimmers assigned to this coach yet.' : 'Belum ada murid yang ditugaskan.'}
            </p>
          ) : (
            <div className="mt-3 divide-y divide-zinc-200">
              {coachRoster.map((s) => {
                const pkg = packages.find((p) => p.id === s.packageId);
                const status = getSwimmerStatus(s);
                return (
                  <div
                    key={s.id}
                    className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#0F766E]">{s.id}</span>
                        <span className="font-semibold text-[#09090B]">{s.name}</span>
                        <span className="rounded bg-[#F4F4F5] px-2 py-0.5 text-xs font-medium text-[#09090B]">
                          {pkg?.name}
                        </span>
                        <StatusBadge status={status} isEn={isEn} />
                      </div>
                      <p className="mt-1 text-xs text-[#52525B]">
                        {s.scheduleDay} · <span className="font-mono">{s.scheduleTime}</span> ·{' '}
                        <span className="font-mono font-semibold text-[#09090B] tabular-nums">
                          {s.remainingMeetings}/{s.totalMeetings} {isEn ? 'left' : 'sisa'}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label htmlFor={`coach-reassign-${s.id}`} className="sr-only">
                        {isEn ? 'Reassign coach' : 'Pindah coach'}
                      </label>
                      <select
                        id={`coach-reassign-${s.id}`}
                        value={s.coachId || ''}
                        onChange={(e) =>
                          assignCoachToSwimmer(s.id, { coachId: e.target.value || null })
                        }
                        className="min-h-[40px] rounded-lg border border-zinc-300 bg-white px-2.5 text-xs font-medium text-[#09090B]"
                      >
                        <option value="">{isEn ? 'Unassign' : 'Lepas Coach'}</option>
                        {coaches.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => openSwimmerDetail(s.id)}
                        className="min-h-[40px] rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-[#09090B] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
                      >
                        {isEn ? 'Sessions' : 'Pertemuan'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {unassignedSwimmers.length > 0 && (
            <div className="mt-4 rounded-xl border border-[#0F766E]/30 bg-[#F0FDFA] p-4">
              <p className="text-xs font-semibold text-[#115E59]">
                {isEn
                  ? 'Unassigned Swimmers Ready to Assign'
                  : 'Murid Belum Punya Coach'}
              </p>
              <div className="mt-2.5 space-y-2">
                {unassignedSwimmers.map((s) => {
                  const pkg = packages.find((p) => p.id === s.packageId);
                  return (
                    <div
                      key={s.id}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-zinc-200 bg-white p-3 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#09090B]">
                          {s.name}{' '}
                          <span className="font-mono text-xs font-medium text-[#0F766E]">
                            · {pkg?.name}
                          </span>
                        </p>
                        <p className="text-xs text-[#52525B]">
                          {s.scheduleDay} · {s.scheduleTime}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => assignCoachToSwimmer(s.id, { coachId: selectedCoach.id })}
                        className="min-h-[40px] shrink-0 rounded-lg bg-[#0F766E] px-3.5 text-xs font-semibold text-white hover:bg-[#115E59]"
                      >
                        {isEn ? `Assign to ${selectedCoach.name}` : `Tugaskan ke Coach Ini`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* COACH TEACHING ACTIVITY LOGS */}
        <section className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#09090B]">
                {isEn ? 'Coach Activity & Teaching Log' : 'Aktivitas & Riwayat Mengajar'}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'all', label: isEn ? 'All' : 'Semua' },
                { key: 'Hadir', label: isEn ? 'Present' : 'Hadir' },
                { key: 'Izin', label: isEn ? 'Excused' : 'Izin' },
                { key: 'Alpa', label: isEn ? 'Absent' : 'Alpa' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setCoachLogFilter(opt.key)}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                    coachLogFilter === opt.key
                      ? 'bg-[#121512] text-white'
                      : 'border border-zinc-200 bg-[#F4F4F5] text-[#09090B] hover:border-zinc-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {filteredCoachLogs.length === 0 ? (
            <p className="mt-3 rounded-lg bg-[#F4F4F5] p-4 text-sm text-[#52525B]">
              {isEn ? 'No activity logs match this filter.' : 'Belum ada aktivitas pada filter ini.'}
            </p>
          ) : (
            <div className="mt-3 divide-y divide-zinc-200">
              {filteredCoachLogs.map((log) => {
                const sw = swimmers.find((s) => s.id === log.swimmerId);
                return (
                  <div key={log.id} className="py-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#09090B] tabular-nums">
                          {log.date} · {log.time}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-semibold ${
                            log.status === 'Hadir'
                              ? 'bg-[#ECFDF5] text-[#047857]'
                              : log.status === 'Izin'
                              ? 'bg-[#FFFBEB] text-[#B45309]'
                              : 'bg-[#FEF2F2] text-[#B91C1C]'
                          }`}
                        >
                          {log.status}
                        </span>
                        {log.sessionNumber && (
                          <span className="rounded bg-[#F4F4F5] px-2 py-0.5 font-mono text-xs font-semibold text-[#09090B]">
                            #{log.sessionNumber}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#52525B]">
                        {isEn ? 'By' : 'Dicatat oleh'}{' '}
                        <span className="font-semibold text-[#09090B]">{log.recordedBy}</span>
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#09090B]">
                        {sw?.name || log.swimmerId}
                      </p>
                      {sw && (
                        <button
                          type="button"
                          onClick={() => openSwimmerDetail(sw.id)}
                          className="text-xs font-semibold text-[#0F766E] hover:underline"
                        >
                          {isEn ? 'Open Swimmer' : 'Buka Member'}
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[#52525B]">{log.notes}</p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );

    const CoachListCards = (
      <div className="space-y-3">
        {coaches.map((coach) => {
          const rosterCount = swimmers.filter((s) => s.coachId === coach.id).length;
          const logsCount = attendanceLogs.filter((l) => l.coachId === coach.id).length;
          const active = selectedCoach?.id === coach.id;
          return (
            <button
              key={coach.id}
              type="button"
              onClick={() => setDashboardParams({ tab: 'coaches', coach: coach.id, swimmer: null })}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors ${
                active
                  ? 'border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#0F766E]'
                  : 'border-zinc-200 bg-white hover:border-zinc-400'
              }`}
            >
              <div className="min-w-0">
                <span className="font-mono text-xs font-semibold text-[#0F766E]">{coach.id}</span>
                <p className="mt-1 font-display text-base font-semibold text-[#09090B]">
                  {coach.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#52525B]">{coach.poolZone}</p>
                <div className="mt-2 flex flex-wrap gap-2 font-mono text-xs font-semibold tabular-nums">
                  <span className="rounded bg-[#F4F4F5] px-2 py-0.5 text-[#09090B]">
                    {rosterCount} {isEn ? 'swimmers' : 'murid'}
                  </span>
                  <span className="rounded bg-white border border-zinc-200 px-2 py-0.5 text-[#52525B]">
                    {logsCount} {isEn ? 'activities' : 'aktivitas'}
                  </span>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-[#52525B] lg:hidden" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    );

    return (
      <div className="space-y-5">
        {/* MOBILE (< lg): MASTER LIST OR DETAIL */}
        <div className="lg:hidden">
          {!isMobileDetailOpen ? (
            <div className="space-y-4">
              {unassignedSwimmers.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-[#FFFBEB] p-4">
                  <p className="text-xs font-semibold text-[#B45309]">
                    {unassignedSwimmers.length}{' '}
                    {isEn
                      ? 'swimmers still waiting for coach assignment'
                      : 'murid belum mendapatkan coach'}
                  </p>
                </div>
              )}
              {CoachListCards}
            </div>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => goBack('/dashboard?tab=coaches')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 text-sm font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'All Coaches' : 'Semua Coach'}</span>
              </button>
              {CoachDetailPanel}
            </div>
          )}
        </div>

        {/* DESKTOP (>= lg): MASTER-DETAIL */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
          <div className="space-y-3 lg:col-span-4">{CoachListCards}</div>
          <div className="lg:col-span-8">{CoachDetailPanel}</div>
        </div>
      </div>
    );
  }

  if (activeView === 'attendance') {
    return (
      <div className="space-y-5">
        <form
          onSubmit={handleQuickAttendance}
          className="rounded-xl border border-zinc-200 bg-white p-5"
        >
          <h2 className="font-display text-lg font-semibold text-[#09090B]">
            {isEn ? 'Mark Attendance' : 'Catat Absen Member'}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="staf-att-swimmer" className="block text-xs font-semibold text-[#09090B]">
                {isEn ? 'Swimmer' : 'Peserta'}
              </label>
              <select
                id="staf-att-swimmer"
                value={quickSwimmerId}
                onChange={(e) => setQuickSwimmerId(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
              >
                {swimmers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} · {s.remainingMeetings}/{s.totalMeetings}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="staf-att-status" className="block text-xs font-semibold text-[#09090B]">
                Status
              </label>
              <select
                id="staf-att-status"
                value={quickStatus}
                onChange={(e) => setQuickStatus(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
              >
                <option value="Hadir">{isEn ? 'Present' : 'Hadir'}</option>
                <option value="Izin">{isEn ? 'Excused' : 'Izin'}</option>
                <option value="Alpa">{isEn ? 'Absent' : 'Alpa'}</option>
              </select>
            </div>
            <div>
              <label htmlFor="staf-att-note" className="block text-xs font-semibold text-[#09090B]">
                {isEn ? 'Note' : 'Catatan'}
              </label>
              <input
                id="staf-att-note"
                type="text"
                value={quickNotes}
                onChange={(e) => setQuickNotes(e.target.value)}
                placeholder={isEn ? 'Optional note...' : 'Catatan latihan...'}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59]"
            >
              {isEn ? 'Save' : 'Simpan Absen'}
            </button>
            {quickNotice && (
              <span
                role="status"
                className={`text-sm font-semibold ${
                  quickNotice.ok ? 'text-[#047857]' : 'text-[#B91C1C]'
                }`}
              >
                {quickNotice.text}
              </span>
            )}
          </div>
        </form>

        <section className="rounded-xl border border-zinc-200 bg-white p-5">
          <h3 className="font-display text-lg font-semibold text-[#09090B]">
            {isEn ? 'Attendance Logs' : 'Riwayat Absensi'}
          </h3>
          <div className="mt-3 divide-y divide-zinc-200">
            {attendanceLogs.map((log) => {
              const sw = swimmers.find((s) => s.id === log.swimmerId);
              return (
                <div key={log.id} className="py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#09090B]">{sw?.name || log.swimmerId}</span>
                    <span className="font-mono text-xs text-[#52525B] tabular-nums">
                      {log.date} · {log.time}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        log.status === 'Hadir'
                          ? 'bg-[#ECFDF5] text-[#047857]'
                          : log.status === 'Izin'
                          ? 'bg-[#FFFBEB] text-[#B45309]'
                          : 'bg-[#FEF2F2] text-[#B91C1C]'
                      }`}
                    >
                      {log.status}
                    </span>
                    <span className="text-xs text-[#52525B]">{log.recordedBy}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#52525B]">{log.notes}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // CHAT VIEW
  const activeAccountMsgs = chatMessages.filter((m) => m.accountId === activeAccountId);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-4">
        <h2 className="font-display text-base font-semibold text-[#09090B]">
          {isEn ? 'Member Accounts' : 'Akun Member'}
        </h2>
        <div className="mt-3 space-y-2">
          {accountThreads.map((accId) => {
            const members = swimmers.filter((s) => s.accountId === accId);
            const msgs = chatMessages.filter((m) => m.accountId === accId);
            const guardian = members[0]?.guardianName || accId;
            const active = activeAccountId === accId;
            return (
              <button
                key={accId}
                type="button"
                onClick={() => setActiveAccountId(accId)}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border p-3 text-left ${
                  active
                    ? 'border-[#0F766E] bg-[#F0FDFA]'
                    : 'border-zinc-200 bg-white hover:bg-[#F4F4F5]'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#09090B]">{guardian}</p>
                  <p className="font-mono text-xs text-[#52525B]">{accId}</p>
                </div>
                {msgs.length > 0 && (
                  <span className="rounded bg-[#121512] px-2 py-0.5 font-mono text-xs text-white">
                    {msgs.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-8">
        <h2 className="font-display text-base font-semibold text-[#09090B]">
          {activeAccountId}
        </h2>

        <div className="mt-3 max-h-[360px] space-y-3 overflow-y-auto rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4">
          {activeAccountMsgs.length === 0 ? (
            <p className="text-sm text-[#52525B]">
              {isEn ? 'No messages yet.' : 'Belum ada pesan.'}
            </p>
          ) : (
            activeAccountMsgs.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-xl p-3.5 text-sm ${
                  msg.senderRole === 'member'
                    ? 'mr-auto border border-zinc-200 bg-white text-[#09090B]'
                    : 'ml-auto bg-[#121512] text-white'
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

        <form onSubmit={handleReplyChat} className="mt-4 flex gap-2">
          <label htmlFor="staff-chat-reply" className="sr-only">
            {isEn ? 'Reply' : 'Balas'}
          </label>
          <input
            id="staff-chat-reply"
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder={isEn ? 'Reply to member...' : 'Tulis balasan...'}
            className="min-h-[48px] flex-1 rounded-lg border border-zinc-300 bg-white px-4 text-sm text-[#09090B]"
          />
          <button
            type="submit"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            {isEn ? 'Send' : 'Kirim'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function StaffPortal({ onBackHome }) {
  const { isEn, swimmers, chatMessages } = useSwimApp();
  const { searchParams, setDashboardParams } = useAppHistory();
  const tabParam = searchParams.get('tab');
  const activeTab = ['members', 'coaches', 'attendance', 'chat'].includes(tabParam)
    ? tabParam
    : 'members';

  const handleSelectTab = (tabId) => {
    setDashboardParams({
      tab: tabId === 'members' ? null : tabId,
      swimmer: null,
      coach: null,
    });
  };

  const unassignedCount = swimmers.filter((s) => !s.coachId).length;

  const navItems = [
    {
      id: 'members',
      label: isEn ? 'Active Members' : 'Member Aktif',
      shortLabel: 'Member',
      icon: Users,
      badge: unassignedCount,
    },
    {
      id: 'coaches',
      label: 'Coach',
      shortLabel: 'Coach',
      icon: UserCheck,
    },
    {
      id: 'attendance',
      label: isEn ? 'Check-In Logs' : 'Absensi',
      shortLabel: 'Absen',
      icon: ClipboardList,
    },
    {
      id: 'chat',
      label: isEn ? 'Member Chats' : 'Chat Member',
      shortLabel: 'Chat',
      icon: MessageSquare,
      badge: chatMessages.length,
    },
  ];

  const titles = {
    members: isEn ? 'Active Members' : 'Member Aktif',
    coaches: isEn ? 'Coach & Activity' : 'Coach & Aktivitas',
    attendance: isEn ? 'Attendance' : 'Absensi',
    chat: isEn ? 'Member Chats' : 'Chat Member',
  };

  return (
    <PortalShell
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      pageTitle={titles[activeTab]}
      onBackHome={onBackHome}
    >
      <StaffWorkspace activeView={activeTab} />
    </PortalShell>
  );
}
