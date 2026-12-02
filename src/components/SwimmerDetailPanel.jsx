import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Plus,
  RefreshCw,
  UserCheck,
  X,
} from 'lucide-react';
import { useSwimApp } from '../context/SwimAppContext';
import {
  POOL_SCHEDULE_SLOTS,
  POOL_ZONES,
  formatRupiah,
  getDaysRemaining,
  getSwimmerStatus,
} from '../data/swimSchoolData';
import ScheduleDayPicker from './ScheduleDayPicker';
import StatusBadge from './StatusBadge';

function formatShortDate(dateStr, isEn) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const monthsId = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const m = (isEn ? monthsEn : monthsId)[monthIdx] || parts[1];
  return `${day} ${m}`;
}

function buildSessionSlots(swimmer, swimmerLogs) {
  const totalCards = Math.max(swimmer.totalMeetings, swimmer.remainingMeetings);
  const usedCount = Math.max(0, totalCards - swimmer.remainingMeetings);

  const consumingLogs = swimmerLogs
    .filter((l) => l.status === 'Hadir' || l.status === 'Alpa')
    .slice()
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.id.localeCompare(b.id);
    });

  const excusedLogs = swimmerLogs.filter((l) => l.status === 'Izin');
  const slotMap = {};
  const unassignedLogs = [];

  for (const log of consumingLogs) {
    const num = Number(log.sessionNumber);
    if (num >= 1 && num <= totalCards && !slotMap[num]) {
      slotMap[num] = log;
    } else {
      unassignedLogs.push(log);
    }
  }

  let cursor = 0;
  for (let num = 1; num <= usedCount && cursor < unassignedLogs.length; num += 1) {
    if (!slotMap[num]) {
      slotMap[num] = unassignedLogs[cursor];
      cursor += 1;
    }
  }
  for (let num = 1; num <= totalCards && cursor < unassignedLogs.length; num += 1) {
    if (!slotMap[num]) {
      slotMap[num] = unassignedLogs[cursor];
      cursor += 1;
    }
  }

  const slots = [];
  for (let num = 1; num <= totalCards; num += 1) {
    const log = slotMap[num] || null;
    const izinLogs = excusedLogs.filter((l) => Number(l.sessionNumber) === num);
    let state = 'available';
    if (log) {
      state = 'logged';
    } else if (num <= usedCount) {
      state = 'legacy_used';
    }
    slots.push({
      number: num,
      state,
      log,
      izinLogs,
    });
  }

  const unlinkedIzinLogs = excusedLogs.filter(
    (l) => !l.sessionNumber || Number(l.sessionNumber) < 1 || Number(l.sessionNumber) > totalCards
  );

  return { slots, usedCount, totalCards, unlinkedIzinLogs };
}

export default function SwimmerDetailPanel({
  swimmer,
  mode = 'member', // 'member' | 'staff'
  onClose,
  onRequestScheduleChange,
}) {
  const {
    isEn,
    packages,
    coaches,
    attendanceLogs,
    currentUser,
    updateSwimmerSchedule,
    assignCoachToSwimmer,
    recordAttendance,
    adjustSwimmerQuota,
    renewSwimmerPackage,
  } = useSwimApp();

  const [scheduleDay, setScheduleDay] = useState(swimmer.scheduleDay);
  const [scheduleTime, setScheduleTime] = useState(swimmer.scheduleTime);
  const [poolZone, setPoolZone] = useState(swimmer.poolZone);
  const [scheduleError, setScheduleError] = useState('');
  const [scheduleSaved, setScheduleSaved] = useState(false);

  const [assignedCoachId, setAssignedCoachId] = useState(swimmer.coachId || '');
  const [assignSaved, setAssignSaved] = useState(false);

  const [selectedSessionNum, setSelectedSessionNum] = useState(null);
  const [attStatus, setAttStatus] = useState('Hadir');
  const [attDate, setAttDate] = useState('2026-12-01');
  const [attNotes, setAttNotes] = useState('');
  const [attFeedback, setAttFeedback] = useState(null);

  const [renewPkgId, setRenewPkgId] = useState(swimmer.packageId);
  const [renewSaved, setRenewSaved] = useState(false);

  const pkg = packages.find((p) => p.id === swimmer.packageId) || packages[0];
  const coach = coaches.find((c) => c.id === swimmer.coachId) || null;
  const status = getSwimmerStatus(swimmer);
  const daysLeft = getDaysRemaining(swimmer.expiresAt);
  const swimmerLogs = attendanceLogs.filter((l) => l.swimmerId === swimmer.id);

  const { slots, usedCount, totalCards, unlinkedIzinLogs } = useMemo(
    () => buildSessionSlots(swimmer, swimmerLogs),
    [swimmer, swimmerLogs]
  );

  const selectedSlot = slots.find((s) => s.number === selectedSessionNum) || null;

  const ratioPct = Math.min(
    100,
    Math.max(0, Math.round((swimmer.remainingMeetings / Math.max(1, swimmer.totalMeetings)) * 100))
  );

  const recorderLabel = `${currentUser?.displayName || 'Admin'} · ${
    currentUser?.role === 'owner' ? 'Owner' : 'Staf'
  }`;

  const handleSaveSchedule = (e) => {
    e.preventDefault();
    const trimmedDay = scheduleDay.trim();
    if (!trimmedDay) {
      setScheduleError(isEn ? 'Select at least 1 training day.' : 'Pilih minimal 1 hari latihan.');
      return;
    }
    const ok = updateSwimmerSchedule(swimmer.id, {
      scheduleDay: trimmedDay,
      scheduleTime,
      poolZone,
    });
    if (ok) {
      setScheduleDay(trimmedDay);
      setScheduleError('');
      setScheduleSaved(true);
      setTimeout(() => setScheduleSaved(false), 2400);
    }
  };

  const handleAssignCoach = (e) => {
    e.preventDefault();
    assignCoachToSwimmer(swimmer.id, {
      coachId: assignedCoachId || null,
      scheduleDay: scheduleDay.trim() || swimmer.scheduleDay,
      scheduleTime,
      poolZone,
    });
    setAssignSaved(true);
    setTimeout(() => setAssignSaved(false), 2400);
  };

  const handleSessionAttendance = (e, { sessionNumber, skipQuotaDeduction = false }) => {
    e.preventDefault();
    const res = recordAttendance(swimmer.id, {
      date: attDate,
      time: swimmer.scheduleTime,
      status: skipQuotaDeduction ? 'Hadir' : attStatus,
      coachId: swimmer.coachId || 'COACH-01',
      recordedBy: recorderLabel,
      notes: attNotes,
      sessionNumber,
      skipQuotaDeduction,
    });
    if (!res.ok) {
      setAttFeedback({
        ok: false,
        text: isEn ? 'Quota is 0. Renew package first.' : 'Kuota habis. Perpanjang paket dulu.',
      });
      return;
    }
    setAttNotes('');
    setAttFeedback({
      ok: true,
      text: isEn
        ? `Session #${sessionNumber} saved.`
        : `Absen pertemuan #${sessionNumber} tersimpan.`,
    });
    setTimeout(() => setAttFeedback(null), 2600);
  };

  const handleRenew = () => {
    renewSwimmerPackage(swimmer.id, renewPkgId);
    setRenewSaved(true);
    setTimeout(() => setRenewSaved(false), 2400);
  };

  return (
    <section
      aria-label={isEn ? `Details for ${swimmer.name}` : `Detail ${swimmer.name}`}
      className="panel-enter space-y-5 rounded-xl border border-zinc-200 bg-white p-5 sm:p-6"
    >
      {/* HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#121512] px-2 py-0.5 font-mono text-xs font-semibold text-[#2DD4BF]">
              {swimmer.id}
            </span>
            <StatusBadge status={status} isEn={isEn} />
            <span className="rounded bg-[#F4F4F5] px-2.5 py-0.5 text-xs font-semibold text-[#09090B]">
              {pkg.name}
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#09090B]">
            {swimmer.name}
          </h2>
          <p className="mt-0.5 text-sm text-[#52525B]">
            {isEn ? swimmer.relationEn : swimmer.relationId} · {swimmer.age}{' '}
            {isEn ? 'yrs' : 'thn'} · {swimmer.guardianName}
          </p>
          {mode === 'staff' && (
            <p className="mt-1 font-mono text-xs font-medium text-[#0F766E]">
              {swimmer.scheduleDay} · {swimmer.scheduleTime} · {swimmer.poolZone}
            </p>
          )}
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close' : 'Tutup'}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium text-[#09090B] hover:bg-[#F4F4F5]"
          >
            <X className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
            <span>{isEn ? 'Close' : 'Tutup'}</span>
          </button>
        )}
      </div>

      {/* GROUPED SUMMARY TILES */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4">
          <p className="text-xs font-semibold text-[#52525B]">
            {isEn ? 'Remaining Sessions' : 'Sisa Pertemuan'}
          </p>
          <p className="mt-1.5 font-mono text-3xl font-semibold text-[#09090B] tabular-nums">
            {swimmer.remainingMeetings}{' '}
            <span className="text-base text-[#52525B]">/ {swimmer.totalMeetings}</span>
          </p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200">
            <div
              className="h-full rounded-full bg-[#0F766E] transition-all"
              style={{ width: `${ratioPct}%` }}
            />
          </div>
          {mode === 'staff' && (
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjustSwimmerQuota(swimmer.id, 1)}
                className="inline-flex min-h-[38px] items-center gap-1 rounded border border-zinc-300 bg-white px-2.5 text-xs font-semibold text-[#09090B] hover:bg-zinc-50"
              >
                <Plus className="h-3 w-3" aria-hidden="true" /> 1
              </button>
              <button
                type="button"
                onClick={() => adjustSwimmerQuota(swimmer.id, -1)}
                className="inline-flex min-h-[38px] items-center rounded border border-zinc-300 bg-white px-2.5 text-xs font-semibold text-[#09090B] hover:bg-zinc-50"
              >
                -1
              </button>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4">
          <p className="text-xs font-semibold text-[#52525B]">
            {isEn ? 'Valid Until' : 'Masa Aktif Hingga'}
          </p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
            {swimmer.expiresAt}
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#52525B]">
            {daysLeft < 0
              ? isEn
                ? `Expired ${Math.abs(daysLeft)}d ago`
                : `Lewat ${Math.abs(daysLeft)} hari`
              : isEn
              ? `${daysLeft} days left · ${swimmer.paymentStatus}`
              : `${daysLeft} hari lagi · ${swimmer.paymentStatus}`}
          </p>
        </div>
      </div>

      {mode === 'member' ? (
        <>
          <div className="rounded-xl border border-zinc-200 bg-[#F0FDFA] p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#115E59]">
                  <Calendar className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
                  <span>{isEn ? 'Schedule & Coach' : 'Jadwal & Pelatih'}</span>
                </div>
                <p className="mt-1.5 font-display text-lg font-semibold text-[#09090B]">
                  {swimmer.scheduleDay} · <span className="font-mono">{swimmer.scheduleTime}</span>
                </p>
                <p className="mt-0.5 text-sm text-[#52525B]">
                  {coach ? coach.name : isEn ? 'Coach pending assignment' : 'Menunggu penugasan coach'} ·{' '}
                  {swimmer.poolZone}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRequestScheduleChange?.(swimmer)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
                <span>{isEn ? 'Request Reschedule' : 'Minta Ganti Jadwal'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="font-display text-base font-semibold text-[#09090B]">
                  {isEn ? 'Meeting History' : 'Riwayat Pertemuan'}
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-[#52525B] tabular-nums">
                {swimmerLogs.length}
              </span>
            </div>

            {swimmerLogs.length === 0 ? (
              <p className="mt-3 rounded-lg bg-[#F4F4F5] p-3.5 text-sm text-[#52525B]">
                {isEn ? 'No sessions logged yet.' : 'Belum ada riwayat pertemuan.'}
              </p>
            ) : (
              <div className="mt-3 divide-y divide-zinc-200">
                {swimmerLogs.map((log) => (
                  <div key={log.id} className="py-3">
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
                      <span className="text-xs text-[#52525B]">{log.recordedBy}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#09090B]">{log.notes}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {/* GROUP 1: SESSION CARDS ATTENDANCE (STAFF & OWNER) */}
          <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#09090B]">
                  {isEn ? 'Session Cards & Attendance' : 'Kartu Pertemuan & Absensi'}
                </h3>
                <p className="mt-0.5 text-xs text-[#52525B]">
                  {isEn
                    ? 'Tap any session card to view check-in history or record attendance.'
                    : 'Klik salah satu kartu pertemuan untuk melihat riwayat atau mencatat absen.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-semibold tabular-nums">
                <span className="rounded-md bg-white px-2.5 py-1 text-[#09090B] border border-zinc-200">
                  {usedCount} {isEn ? 'used' : 'terpakai'}
                </span>
                <span className="rounded-md bg-[#F0FDFA] px-2.5 py-1 text-[#115E59] border border-[#0F766E]/25">
                  {swimmer.remainingMeetings} {isEn ? 'left' : 'tersisa'}
                </span>
                <span className="rounded-md bg-[#121512] px-2.5 py-1 text-white">
                  {totalCards} {isEn ? 'total' : 'total'}
                </span>
              </div>
            </div>

            {/* GRID OF N SESSION CARDS */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {slots.map((slot) => {
                const isSelected = selectedSessionNum === slot.number;
                const logStatus = slot.log?.status;
                const hasIzin = slot.izinLogs.length > 0;

                let statusLabel = isEn ? 'Available' : 'Kosong';
                let badgeClass = 'bg-[#F4F4F5] text-[#52525B]';
                let cardStyle =
                  'border-dashed border-zinc-300 bg-white hover:border-[#0F766E]';

                if (slot.state === 'logged') {
                  statusLabel = logStatus;
                  if (logStatus === 'Hadir') {
                    badgeClass = 'bg-[#ECFDF5] text-[#047857]';
                    cardStyle = 'border-emerald-200 bg-white hover:border-[#0F766E]';
                  } else {
                    badgeClass = 'bg-[#FEF2F2] text-[#B91C1C]';
                    cardStyle = 'border-red-200 bg-white hover:border-[#0F766E]';
                  }
                } else if (slot.state === 'legacy_used') {
                  statusLabel = isEn ? 'Completed' : 'Terpakai';
                  badgeClass = 'bg-zinc-200 text-[#09090B]';
                  cardStyle = 'border-zinc-300 bg-white hover:border-[#0F766E]';
                } else if (hasIzin) {
                  statusLabel = 'Izin';
                  badgeClass = 'bg-[#FFFBEB] text-[#B45309]';
                  cardStyle = 'border-amber-300 bg-white hover:border-[#0F766E]';
                }

                return (
                  <button
                    key={slot.number}
                    type="button"
                    onClick={() => {
                      setSelectedSessionNum(isSelected ? null : slot.number);
                      setAttFeedback(null);
                    }}
                    aria-pressed={isSelected}
                    className={`flex min-h-[76px] flex-col justify-between rounded-xl border p-3 text-left transition-colors ${
                      isSelected
                        ? 'border-[#0F766E] bg-[#F0FDFA] ring-2 ring-[#0F766E]'
                        : cardStyle
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-1.5">
                      <span className="font-mono text-xs font-semibold text-[#09090B] tabular-nums">
                        #{slot.number}
                      </span>
                      <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}>
                        {statusLabel}
                      </span>
                    </div>
                    <p className="mt-2 truncate font-mono text-xs text-[#52525B] tabular-nums">
                      {slot.log
                        ? formatShortDate(slot.log.date, isEn)
                        : slot.state === 'legacy_used'
                        ? isEn
                          ? 'Initial quota'
                          : 'Sesi awal'
                        : hasIzin
                        ? formatShortDate(slot.izinLogs[0].date, isEn)
                        : isEn
                        ? 'Tap to check in'
                        : 'Klik untuk absen'}
                    </p>
                  </button>
                );
              })}
            </div>

            {attFeedback && (
              <div
                role="status"
                className={`mt-4 flex items-center gap-2 rounded-lg border p-3 text-xs font-semibold ${
                  attFeedback.ok
                    ? 'border-emerald-200 bg-[#ECFDF5] text-[#047857]'
                    : 'border-red-200 bg-[#FEF2F2] text-[#B91C1C]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{attFeedback.text}</span>
              </div>
            )}

            {/* SELECTED SESSION DETAIL / CHECKOUT PANEL */}
            {selectedSlot ? (
              <div className="panel-enter mt-4 rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#121512] px-2 py-0.5 font-mono text-xs font-semibold text-[#2DD4BF]">
                      {isEn ? `Session #${selectedSlot.number}` : `Pertemuan #${selectedSlot.number}`}
                    </span>
                    {selectedSlot.log ? (
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-semibold ${
                          selectedSlot.log.status === 'Hadir'
                            ? 'bg-[#ECFDF5] text-[#047857]'
                            : 'bg-[#FEF2F2] text-[#B91C1C]'
                        }`}
                      >
                        {selectedSlot.log.status}
                      </span>
                    ) : selectedSlot.state === 'legacy_used' ? (
                      <span className="rounded bg-zinc-200 px-2 py-0.5 text-xs font-semibold text-[#09090B]">
                        {isEn ? 'Completed' : 'Sudah Terpakai'}
                      </span>
                    ) : (
                      <span className="rounded bg-[#F0FDFA] px-2 py-0.5 text-xs font-semibold text-[#115E59]">
                        {isEn ? 'Ready for Check-In' : 'Siap Absen'}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSessionNum(null)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#09090B]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isEn ? 'Hide' : 'Tutup'}</span>
                  </button>
                </div>

                {selectedSlot.log ? (
                  <div className="mt-4 space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-lg bg-[#F4F4F5] p-3">
                        <p className="text-xs font-medium text-[#52525B]">
                          {isEn ? 'Attendance Date & Time' : 'Tanggal & Jam Hadir'}
                        </p>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#09090B] tabular-nums">
                          {selectedSlot.log.date}
                        </p>
                        <p className="font-mono text-xs text-[#52525B] tabular-nums">
                          {selectedSlot.log.time}
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#F4F4F5] p-3">
                        <p className="text-xs font-medium text-[#52525B]">
                          {isEn ? 'Checked Out By' : 'Dicatat / Checkout Oleh'}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#09090B]">
                          {selectedSlot.log.recordedBy}
                        </p>
                        <p className="text-xs text-[#0F766E]">
                          {coaches.find((c) => c.id === selectedSlot.log.coachId)?.name ||
                            coach?.name ||
                            (isEn ? 'No coach' : 'Tanpa coach')}
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#F4F4F5] p-3">
                        <p className="text-xs font-medium text-[#52525B]">
                          {isEn ? 'Session Notes' : 'Catatan Latihan'}
                        </p>
                        <p className="mt-1 text-sm text-[#09090B]">
                          {selectedSlot.log.notes}
                        </p>
                      </div>
                    </div>

                    {selectedSlot.izinLogs.length > 0 && (
                      <div className="rounded-lg border border-amber-200 bg-[#FFFBEB] p-3 text-xs">
                        <p className="font-semibold text-[#B45309]">
                          {isEn ? 'Previous Excused Record' : 'Riwayat Izin Sebelumnya'}
                        </p>
                        {selectedSlot.izinLogs.map((iz) => (
                          <p key={iz.id} className="mt-1 text-[#09090B]">
                            <span className="font-mono font-semibold">{iz.date}</span> ·{' '}
                            {iz.recordedBy} · {iz.notes}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ) : selectedSlot.state === 'legacy_used' ? (
                  <div className="mt-4 space-y-4">
                    <p className="rounded-lg bg-[#F4F4F5] p-3 text-sm text-[#52525B]">
                      {isEn
                        ? `Session #${selectedSlot.number} was used from initial package quota before detailed digital logs.`
                        : `Pertemuan #${selectedSlot.number} sudah terpakai dari kuota awal sebelum pencatatan detail.`}
                    </p>
                    <form
                      onSubmit={(e) =>
                        handleSessionAttendance(e, {
                          sessionNumber: selectedSlot.number,
                          skipQuotaDeduction: true,
                        })
                      }
                      className="grid grid-cols-1 gap-3 border-t border-zinc-200 pt-3 sm:grid-cols-3"
                    >
                      <div>
                        <label
                          htmlFor="backfill-date"
                          className="block text-xs font-semibold text-[#09090B]"
                        >
                          {isEn ? 'Session Date' : 'Tanggal Hadir'}
                        </label>
                        <input
                          id="backfill-date"
                          type="date"
                          value={attDate}
                          onChange={(e) => setAttDate(e.target.value)}
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-xs text-[#09090B]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="backfill-note"
                          className="block text-xs font-semibold text-[#09090B]"
                        >
                          {isEn ? 'Add Session Note (No Quota Change)' : 'Lengkapi Catatan Tanpa Potong Kuota'}
                        </label>
                        <div className="mt-1 flex gap-2">
                          <input
                            id="backfill-note"
                            type="text"
                            value={attNotes}
                            onChange={(e) => setAttNotes(e.target.value)}
                            placeholder={isEn ? 'Training note...' : 'Catatan pertemuan...'}
                            className="min-h-[44px] min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                          />
                          <button
                            type="submit"
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#121512] px-4 text-xs font-semibold text-white hover:bg-[#0F766E]"
                          >
                            {isEn ? 'Save Record' : 'Simpan Riwayat'}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) =>
                      handleSessionAttendance(e, { sessionNumber: selectedSlot.number })
                    }
                    className="mt-4 space-y-4"
                  >
                    {selectedSlot.izinLogs.length > 0 && (
                      <div className="rounded-lg border border-amber-200 bg-[#FFFBEB] p-3 text-xs">
                        <p className="font-semibold text-[#B45309]">
                          {isEn ? 'Excused History on This Slot' : 'Catatan Izin Pada Sesi Ini'}
                        </p>
                        {selectedSlot.izinLogs.map((iz) => (
                          <p key={iz.id} className="mt-1 text-[#09090B]">
                            <span className="font-mono font-semibold">{iz.date}</span> ·{' '}
                            {iz.recordedBy} · {iz.notes}
                          </p>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <p className="text-xs font-semibold text-[#09090B]">
                          {isEn ? 'Attendance Status' : 'Status Kehadiran'}
                        </p>
                        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                          {[
                            { value: 'Hadir', label: isEn ? 'Present' : 'Hadir' },
                            { value: 'Izin', label: isEn ? 'Excused' : 'Izin' },
                            { value: 'Alpa', label: isEn ? 'Absent' : 'Alpa' },
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setAttStatus(opt.value)}
                              aria-pressed={attStatus === opt.value}
                              className={`min-h-[44px] rounded-lg border text-xs font-semibold transition-colors ${
                                attStatus === opt.value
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
                        <label
                          htmlFor="card-att-date"
                          className="block text-xs font-semibold text-[#09090B]"
                        >
                          {isEn ? 'Session Date' : 'Tanggal Hadir'}
                        </label>
                        <input
                          id="card-att-date"
                          type="date"
                          value={attDate}
                          onChange={(e) => setAttDate(e.target.value)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm text-[#09090B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="card-att-note"
                          className="block text-xs font-semibold text-[#09090B]"
                        >
                          {isEn ? 'Progress Note' : 'Catatan Latihan'}
                        </label>
                        <input
                          id="card-att-note"
                          type="text"
                          value={attNotes}
                          onChange={(e) => setAttNotes(e.target.value)}
                          placeholder={isEn ? 'Example: freestyle 25m' : 'Contoh: gaya bebas 25m'}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-zinc-200 pt-3 sm:flex-row sm:items-center">
                      <p className="text-xs text-[#52525B]">
                        {isEn ? 'Recorded by:' : 'Dicatat oleh:'}{' '}
                        <span className="font-semibold text-[#09090B]">{recorderLabel}</span>
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#115E59]"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isEn
                            ? `Save Session #${selectedSlot.number}`
                            : `Simpan Absen Pertemuan #${selectedSlot.number}`}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs text-[#52525B]">
                <FileText className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Select any session card above to inspect who checked it in, date, notes, or record new attendance.'
                    : 'Pilih kartu pertemuan di atas untuk melihat detail petugas absen, tanggal hadir, catatan, atau isi absen baru.'}
                </span>
              </div>
            )}

            {unlinkedIzinLogs.length > 0 && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-[#FFFBEB] p-3.5 text-xs">
                <p className="font-semibold text-[#B45309]">
                  {isEn ? 'Other Excused Logs' : 'Riwayat Izin Lainnya'}
                </p>
                <div className="mt-1.5 space-y-1">
                  {unlinkedIzinLogs.map((iz) => (
                    <p key={iz.id} className="text-[#09090B]">
                      <span className="font-mono font-semibold">{iz.date}</span> · {iz.recordedBy} ·{' '}
                      {iz.notes}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* GROUP 2: SCHEDULE, COACH ASSIGNMENT & PACKAGE RENEWAL */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <form
              onSubmit={handleSaveSchedule}
              className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="font-display text-base font-semibold text-[#09090B]">
                  {isEn ? 'Manage Training Schedule' : 'Atur Jadwal Latihan'}
                </h3>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <ScheduleDayPicker
                    id="detail-day"
                    label={isEn ? 'Training Days' : 'Hari Latihan'}
                    value={scheduleDay}
                    onChange={(val) => {
                      setScheduleDay(val);
                      if (scheduleError) setScheduleError('');
                    }}
                    isEn={isEn}
                    hasError={Boolean(scheduleError)}
                  />
                  {scheduleError && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{scheduleError}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="detail-time" className="block text-xs font-semibold text-[#09090B]">
                    {isEn ? 'Time' : 'Jam'}
                  </label>
                  <select
                    id="detail-time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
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
                  <label htmlFor="detail-zone" className="block text-xs font-semibold text-[#09090B]">
                    {isEn ? 'Pool Zone' : 'Area Kolam'}
                  </label>
                  <select
                    id="detail-zone"
                    value={poolZone}
                    onChange={(e) => setPoolZone(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                  >
                    {POOL_ZONES.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
                >
                  {isEn ? 'Save Schedule' : 'Simpan Jadwal'}
                </button>
                {scheduleSaved && (
                  <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isEn ? 'Updated' : 'Tersimpan'}
                  </span>
                )}
              </div>
            </form>

            <div className="space-y-4">
              <form
                onSubmit={handleAssignCoach}
                className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5"
              >
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                  <h3 className="font-display text-base font-semibold text-[#09090B]">
                    {isEn ? 'Assigned Coach' : 'Tugaskan Coach'}
                  </h3>
                </div>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="assign-coach-select" className="sr-only">
                    {isEn ? 'Select Coach' : 'Pilih Coach'}
                  </label>
                  <select
                    id="assign-coach-select"
                    value={assignedCoachId}
                    onChange={(e) => setAssignedCoachId(e.target.value)}
                    className="min-h-[44px] flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                  >
                    <option value="">{isEn ? '-- Unassigned --' : '-- Belum Ada --'}</option>
                    {coaches.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        {ch.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#121512] px-4 text-sm font-semibold text-white hover:bg-[#0F766E]"
                  >
                    {isEn ? 'Save' : 'Simpan'}
                  </button>
                </div>
                {assignSaved && (
                  <p role="status" className="mt-2 text-xs font-semibold text-[#047857]">
                    {isEn ? 'Coach updated.' : 'Coach diperbarui.'}
                  </p>
                )}
              </form>

              <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B]">
                  <RefreshCw className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                  <span>{isEn ? 'Renew Package' : 'Perpanjang Paket'}</span>
                </div>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <label htmlFor="renew-pkg-select" className="sr-only">
                    {isEn ? 'Choose package' : 'Pilih paket'}
                  </label>
                  <select
                    id="renew-pkg-select"
                    value={renewPkgId}
                    onChange={(e) => setRenewPkgId(e.target.value)}
                    className="min-h-[44px] flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} · {p.totalMeetings}x · {formatRupiah(p.price)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleRenew}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
                  >
                    {isEn ? 'Renew' : 'Perpanjang'}
                  </button>
                </div>
                {renewSaved && (
                  <p role="status" className="mt-2 text-xs font-semibold text-[#047857]">
                    {isEn ? 'Package renewed.' : 'Paket diperpanjang.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
