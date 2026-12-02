import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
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

  const ratioPct = Math.min(
    100,
    Math.max(0, Math.round((swimmer.remainingMeetings / Math.max(1, swimmer.totalMeetings)) * 100))
  );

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

  const handleStaffAttendance = (e) => {
    e.preventDefault();
    const res = recordAttendance(swimmer.id, {
      date: attDate,
      time: swimmer.scheduleTime,
      status: attStatus,
      coachId: swimmer.coachId || 'COACH-01',
      recordedBy: `${currentUser?.displayName || 'Admin'}`,
      notes: attNotes,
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
      text: isEn ? 'Attendance saved.' : 'Absen tersimpan.',
    });
    setTimeout(() => setAttFeedback(null), 2400);
  };

  const handleRenew = () => {
    renewSwimmerPackage(swimmer.id, renewPkgId);
    setRenewSaved(true);
    setTimeout(() => setRenewSaved(false), 2400);
  };

  return (
    <section
      aria-label={isEn ? `Details for ${swimmer.name}` : `Detail ${swimmer.name}`}
      className="panel-enter rounded-xl border border-zinc-200 bg-white p-5 sm:p-6"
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
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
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

      {/* SCHEDULE SECTION: READ-ONLY + CHAT REQUEST FOR MEMBER | EDITABLE FOR STAFF/OWNER */}
      {mode === 'member' ? (
        <div className="mt-4 rounded-xl border border-zinc-200 bg-[#F0FDFA] p-4 sm:p-5">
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
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* STAFF/OWNER SCHEDULE EDITOR */}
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

          {/* STAFF/OWNER COACH + ATTENDANCE CONTROLS */}
          <div className="space-y-4">
            <form
              onSubmit={handleAssignCoach}
              className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="font-display text-base font-semibold text-[#09090B]">
                  {isEn ? 'Assign Coach' : 'Tugaskan Coach'}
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
                  {isEn ? 'Assign' : 'Simpan'}
                </button>
              </div>
              {assignSaved && (
                <p role="status" className="mt-2 text-xs font-semibold text-[#047857]">
                  {isEn ? 'Coach updated.' : 'Coach diperbarui.'}
                </p>
              )}
            </form>

            <form
              onSubmit={handleStaffAttendance}
              className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#09090B]">
                {isEn ? 'Mark Attendance' : 'Catat Absen'}
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="staff-att-status" className="sr-only">Status</label>
                  <select
                    id="staff-att-status"
                    value={attStatus}
                    onChange={(e) => setAttStatus(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-2.5 text-sm text-[#09090B]"
                  >
                    <option value="Hadir">{isEn ? 'Present (-1)' : 'Hadir (-1)'}</option>
                    <option value="Izin">{isEn ? 'Excused' : 'Izin'}</option>
                    <option value="Alpa">{isEn ? 'No-show (-1)' : 'Alpa (-1)'}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="staff-att-date" className="sr-only">Date</label>
                  <input
                    id="staff-att-date"
                    type="date"
                    value={attDate}
                    onChange={(e) => setAttDate(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-2.5 font-mono text-xs text-[#09090B]"
                  />
                </div>
                <div className="col-span-2 flex gap-2">
                  <label htmlFor="staff-att-note" className="sr-only">Note</label>
                  <input
                    id="staff-att-note"
                    type="text"
                    placeholder={isEn ? 'Session note...' : 'Catatan latihan...'}
                    value={attNotes}
                    onChange={(e) => setAttNotes(e.target.value)}
                    className="min-h-[44px] min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
                  >
                    {isEn ? 'Save' : 'Catat'}
                  </button>
                </div>
              </div>
              {attFeedback && (
                <p
                  role="status"
                  className={`mt-2 text-xs font-semibold ${
                    attFeedback.ok ? 'text-[#047857]' : 'text-[#B91C1C]'
                  }`}
                >
                  {attFeedback.text}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* STAFF/OWNER PACKAGE RENEWAL */}
      {mode === 'staff' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-[#F4F4F5] p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#09090B]">
            <RefreshCw className="h-4 w-4 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
            <span>{isEn ? 'Renew Package' : 'Perpanjang Paket'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="renew-pkg-select" className="sr-only">
              {isEn ? 'Choose package' : 'Pilih paket'}
            </label>
            <select
              id="renew-pkg-select"
              value={renewPkgId}
              onChange={(e) => setRenewPkgId(e.target.value)}
              className="min-h-[44px] rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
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
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
            >
              {isEn ? 'Renew' : 'Perpanjang'}
            </button>
            {renewSaved && (
              <span role="status" className="text-xs font-semibold text-[#047857]">
                {isEn ? 'Renewed' : 'Berhasil'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* SESSION HISTORY */}
      <div className="mt-5 rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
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
    </section>
  );
}
