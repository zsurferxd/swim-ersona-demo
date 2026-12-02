import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import { useSwimApp } from '../context/SwimAppContext';
import { useAppHistory } from '../hooks/useAppHistory';
import { getSwimmerStatus, parseScheduleDays } from '../data/swimSchoolData';

const ANCHOR_DATE = '2026-12-01';

const WEEKDAY_BY_JS_DAY = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const WEEKDAY_EN_BY_KEY = {
  Minggu: 'Sunday',
  Senin: 'Monday',
  Selasa: 'Tuesday',
  Rabu: 'Wednesday',
  Kamis: 'Thursday',
  Jumat: 'Friday',
  Sabtu: 'Saturday',
};

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function parseUtcDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function formatUtcDate(dateObj) {
  const y = dateObj.getUTCFullYear();
  const m = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysUtc(dateStr, days) {
  const dt = parseUtcDate(dateStr);
  dt.setUTCDate(dt.getUTCDate() + days);
  return formatUtcDate(dt);
}

function addMonthsMinusOneDay(dateStr, months) {
  const dt = parseUtcDate(dateStr);
  dt.setUTCMonth(dt.getUTCMonth() + months);
  dt.setUTCDate(dt.getUTCDate() - 1);
  return formatUtcDate(dt);
}

function formatFullDateLabel(dateStr, isEn) {
  const dt = parseUtcDate(dateStr);
  const key = WEEKDAY_BY_JS_DAY[dt.getUTCDay()];
  const dayName = isEn ? WEEKDAY_EN_BY_KEY[key] : key;
  const monthName = (isEn ? MONTHS_EN : MONTHS_ID)[dt.getUTCMonth()];
  return `${dayName}, ${dt.getUTCDate()} ${monthName} ${dt.getUTCFullYear()}`;
}

function formatMonthLabel(monthKey, isEn) {
  const [y, m] = monthKey.split('-').map(Number);
  const monthName = (isEn ? MONTHS_EN : MONTHS_ID)[m - 1] || monthKey;
  return `${monthName} ${y}`;
}

export default function ScheduleOverviewPanel({ onOpenSwimmer }) {
  const { isEn, swimmers, packages, coaches, attendanceLogs } = useSwimApp();
  const { searchParams, setDashboardParams, goBack } = useAppHistory();

  const rangeParam = searchParams.get('range');
  const activeRange = ['week', 'month', '3m', '6m', '1y'].includes(rangeParam)
    ? rangeParam
    : 'week';
  const dateParam = searchParams.get('date');

  const [expandedMonths, setExpandedMonths] = useState({ '2026-12': true });

  const rangeOptions = [
    { key: 'week', labelId: 'Minggu Ini', labelEn: 'This Week' },
    { key: 'month', labelId: 'Bulan Ini', labelEn: 'This Month' },
    { key: '3m', labelId: '3 Bulan Kedepan', labelEn: 'Next 3 Months' },
    { key: '6m', labelId: '6 Bulan Kedepan', labelEn: 'Next 6 Months' },
    { key: '1y', labelId: '1 Tahun', labelEn: '1 Year' },
  ];

  const { startDate, endDate } = useMemo(() => {
    if (activeRange === 'week') {
      return { startDate: ANCHOR_DATE, endDate: addDaysUtc(ANCHOR_DATE, 6) };
    }
    if (activeRange === 'month') {
      return { startDate: ANCHOR_DATE, endDate: addMonthsMinusOneDay(ANCHOR_DATE, 1) };
    }
    if (activeRange === '3m') {
      return { startDate: ANCHOR_DATE, endDate: addMonthsMinusOneDay(ANCHOR_DATE, 3) };
    }
    if (activeRange === '6m') {
      return { startDate: ANCHOR_DATE, endDate: addMonthsMinusOneDay(ANCHOR_DATE, 6) };
    }
    return { startDate: ANCHOR_DATE, endDate: addMonthsMinusOneDay(ANCHOR_DATE, 12) };
  }, [activeRange]);

  const activeSwimmersWithDays = useMemo(
    () =>
      swimmers
        .filter((s) => getSwimmerStatus(s) !== 'Expired' && s.remainingMeetings > 0)
        .map((s) => ({
          ...s,
          parsedDays: parseScheduleDays(s.scheduleDay),
        })),
    [swimmers]
  );

  const dayEntries = useMemo(() => {
    const entries = [];
    let cursor = parseUtcDate(startDate);
    const endDt = parseUtcDate(endDate);

    while (cursor <= endDt) {
      const dateStr = formatUtcDate(cursor);
      const dayKey = WEEKDAY_BY_JS_DAY[cursor.getUTCDay()];
      const scheduled = activeSwimmersWithDays
        .filter((s) => s.parsedDays.includes(dayKey))
        .sort((a, b) => a.scheduleTime.localeCompare(b.scheduleTime));

      const logsOnDay = attendanceLogs.filter((l) => l.date === dateStr);
      const activeWithinExpiryCount = scheduled.filter((s) => dateStr <= s.expiresAt).length;

      if (scheduled.length > 0 || logsOnDay.length > 0) {
        entries.push({
          date: dateStr,
          monthKey: dateStr.slice(0, 7),
          dayKey,
          scheduled,
          activeWithinExpiryCount,
          logsOnDay,
        });
      }

      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }

    return entries;
  }, [startDate, endDate, activeSwimmersWithDays, attendanceLogs]);

  const monthGroups = useMemo(() => {
    const groups = [];
    const map = new Map();
    for (const entry of dayEntries) {
      if (!map.has(entry.monthKey)) {
        const grp = {
          monthKey: entry.monthKey,
          days: [],
          totalSessions: 0,
          totalCheckins: 0,
        };
        map.set(entry.monthKey, grp);
        groups.push(grp);
      }
      const grp = map.get(entry.monthKey);
      grp.days.push(entry);
      grp.totalSessions += entry.scheduled.length;
      grp.totalCheckins += entry.logsOnDay.length;
    }
    return groups;
  }, [dayEntries]);

  const selectedDate =
    (dateParam && dayEntries.some((d) => d.date === dateParam) ? dateParam : null) ||
    dayEntries[0]?.date ||
    ANCHOR_DATE;

  const selectedDayEntry =
    dayEntries.find((d) => d.date === selectedDate) || {
      date: selectedDate,
      scheduled: [],
      activeWithinExpiryCount: 0,
      logsOnDay: attendanceLogs.filter((l) => l.date === selectedDate),
    };

  const isMobileDayOpen = Boolean(dateParam && dayEntries.some((d) => d.date === dateParam));

  const timeSlotGroups = useMemo(() => {
    const groups = [];
    const map = new Map();
    for (const sw of selectedDayEntry.scheduled) {
      if (!map.has(sw.scheduleTime)) {
        const g = { time: sw.scheduleTime, items: [] };
        map.set(sw.scheduleTime, g);
        groups.push(g);
      }
      map.get(sw.scheduleTime).items.push(sw);
    }
    return groups;
  }, [selectedDayEntry]);

  const uniqueCoachesOnDay = useMemo(() => {
    const ids = new Set(selectedDayEntry.scheduled.map((s) => s.coachId).filter(Boolean));
    return ids.size;
  }, [selectedDayEntry]);

  const totalScheduledInRange = dayEntries.reduce((sum, d) => sum + d.scheduled.length, 0);
  const totalLogsInRange = dayEntries.reduce((sum, d) => sum + d.logsOnDay.length, 0);

  const handleSelectRange = (rangeKey) => {
    setDashboardParams({ tab: 'schedule', range: rangeKey === 'week' ? null : rangeKey, date: null });
  };

  const handleSelectDate = (dateStr) => {
    setDashboardParams({
      tab: 'schedule',
      range: activeRange === 'week' ? null : activeRange,
      date: dateStr,
    });
  };

  const toggleMonth = (monthKey) => {
    setExpandedMonths((prev) => ({ ...prev, [monthKey]: !prev[monthKey] }));
  };

  const renderDayCard = (entry) => {
    const active = selectedDate === entry.date;
    return (
      <button
        key={entry.date}
        type="button"
        onClick={() => handleSelectDate(entry.date)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
          active
            ? 'border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#0F766E]'
            : 'border-zinc-200 bg-white hover:border-zinc-400'
        }`}
      >
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-[#09090B]">
            {formatFullDateLabel(entry.date, isEn)}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums">
            <span className="rounded bg-[#F4F4F5] px-2 py-0.5 font-semibold text-[#09090B]">
              {entry.scheduled.length} {isEn ? 'sessions' : 'sesi'}
            </span>
            {entry.logsOnDay.length > 0 && (
              <span className="rounded bg-[#ECFDF5] px-2 py-0.5 font-semibold text-[#047857]">
                {entry.logsOnDay.length} {isEn ? 'checked in' : 'absen'}
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#52525B]" aria-hidden="true" />
      </button>
    );
  };

  const DayListContent = (
    <div className="space-y-3">
      {dayEntries.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center text-sm text-[#52525B]">
          {isEn ? 'No active schedules in this range.' : 'Belum ada jadwal aktif di rentang ini.'}
        </div>
      ) : activeRange === 'week' || activeRange === 'month' ? (
        <div className="space-y-2.5">{dayEntries.map(renderDayCard)}</div>
      ) : (
        <div className="space-y-3">
          {monthGroups.map((grp, idx) => {
            const isOpen =
              expandedMonths[grp.monthKey] !== undefined ? expandedMonths[grp.monthKey] : idx === 0;
            return (
              <div
                key={grp.monthKey}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggleMonth(grp.monthKey)}
                  aria-expanded={isOpen}
                  className="flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#F4F4F5] px-4 py-3 text-left hover:bg-zinc-200/70"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-[#09090B]">
                      {formatMonthLabel(grp.monthKey, isEn)}
                    </p>
                    <p className="font-mono text-xs text-[#52525B] tabular-nums">
                      {grp.days.length} {isEn ? 'active days' : 'hari aktif'} · {grp.totalSessions}{' '}
                      {isEn ? 'sessions' : 'sesi'}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-[#52525B] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && <div className="space-y-2 p-3">{grp.days.map(renderDayCard)}</div>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const DailyDetailPanel = (
    <div className="panel-enter space-y-5">
      {/* DAILY HEADER SUMMARY */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <span className="rounded bg-[#121512] px-2 py-0.5 font-mono text-xs font-semibold text-[#2DD4BF]">
              {selectedDayEntry.date}
            </span>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#09090B] sm:text-2xl">
              {formatFullDateLabel(selectedDayEntry.date, isEn)}
            </h2>
            <p className="mt-0.5 text-xs text-[#52525B]">
              {isEn
                ? 'Full breakdown of scheduled classes and recorded check-ins for this day.'
                : 'Rincian keseluruhan jadwal aktif serta check-in yang tercatat pada hari ini.'}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-3.5">
            <p className="text-xs font-medium text-[#52525B]">
              {isEn ? 'Scheduled' : 'Sesi Terjadwal'}
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
              {selectedDayEntry.scheduled.length}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5">
            <p className="text-xs font-medium text-[#047857]">
              {isEn ? 'Checked In' : 'Sudah Absen'}
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#047857] tabular-nums">
              {selectedDayEntry.logsOnDay.length}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-[#F4F4F5] p-3.5">
            <p className="text-xs font-medium text-[#52525B]">
              {isEn ? 'Coaches' : 'Coach Bertugas'}
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
              {uniqueCoachesOnDay}
            </p>
          </div>
        </div>
      </section>

      {/* GROUPED BY TIME SLOT */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-[#09090B]">
              {isEn ? 'Daily Schedule by Time Slot' : 'Aktivitas Jadwal per Jam'}
            </h3>
          </div>
          <span className="font-mono text-xs font-semibold text-[#52525B] tabular-nums">
            {timeSlotGroups.length} {isEn ? 'slots' : 'slot'}
          </span>
        </div>

        {timeSlotGroups.length === 0 ? (
          <p className="mt-3 rounded-lg bg-[#F4F4F5] p-4 text-sm text-[#52525B]">
            {isEn ? 'No recurring sessions scheduled on this day.' : 'Tidak ada jadwal rutin pada hari ini.'}
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {timeSlotGroups.map((group) => (
              <div
                key={group.time}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-[#F4F4F5]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-zinc-200 bg-white px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-sm font-semibold text-[#09090B]">
                    <Clock className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                    <span>{group.time}</span>
                  </div>
                  <span className="rounded bg-[#F4F4F5] px-2 py-0.5 font-mono text-xs font-semibold text-[#52525B] tabular-nums">
                    {group.items.length} {isEn ? 'swimmers' : 'peserta'}
                  </span>
                </div>

                <div className="divide-y divide-zinc-200 bg-white">
                  {group.items.map((sw) => {
                    const pkg = packages.find((p) => p.id === sw.packageId);
                    const coach = coaches.find((c) => c.id === sw.coachId);
                    const checkedLog = selectedDayEntry.logsOnDay.find(
                      (l) => l.swimmerId === sw.id
                    );
                    const beyondExpiry = selectedDayEntry.date > sw.expiresAt;

                    return (
                      <div
                        key={sw.id}
                        className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-[#0F766E]">
                              {sw.id}
                            </span>
                            <span className="font-semibold text-[#09090B]">{sw.name}</span>
                            <span className="rounded bg-[#F4F4F5] px-2 py-0.5 text-xs font-medium text-[#09090B]">
                              {pkg?.name}
                            </span>
                            {checkedLog ? (
                              <span className="inline-flex items-center gap-1 rounded bg-[#ECFDF5] px-2 py-0.5 text-xs font-semibold text-[#047857]">
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                {isEn ? 'Checked In' : 'Sudah Absen'}
                              </span>
                            ) : beyondExpiry ? (
                              <span className="rounded bg-[#FFFBEB] px-2 py-0.5 text-xs font-semibold text-[#B45309]">
                                {isEn ? 'Renewal Projected' : 'Estimasi Perpanjang'}
                              </span>
                            ) : (
                              <span className="rounded bg-[#F0FDFA] px-2 py-0.5 text-xs font-semibold text-[#115E59]">
                                {isEn ? 'Active Slot' : 'Jadwal Aktif'}
                              </span>
                            )}
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#52525B]">
                            <span className="inline-flex items-center gap-1">
                              <Users className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                              {coach ? coach.name : isEn ? 'Unassigned' : 'Belum Assign'}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                              {sw.poolZone}
                            </span>
                          </div>

                          {checkedLog && (
                            <p className="mt-1.5 text-xs text-[#09090B]">
                              <span className="font-semibold text-[#047857]">
                                {checkedLog.recordedBy}
                              </span>{' '}
                              · {checkedLog.notes}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenSwimmer?.(sw.id)}
                          className="min-h-[40px] shrink-0 rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-[#09090B] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
                        >
                          {isEn ? 'Open Member' : 'Buka Member'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RECORDED CHECK-INS ON THIS DATE */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-[#09090B]">
            {isEn ? 'Recorded Check-Ins on This Day' : 'Riwayat Absensi Tercatat Hari Ini'}
          </h3>
          <span className="font-mono text-xs font-semibold text-[#52525B] tabular-nums">
            {selectedDayEntry.logsOnDay.length}
          </span>
        </div>

        {selectedDayEntry.logsOnDay.length === 0 ? (
          <p className="mt-3 rounded-lg bg-[#F4F4F5] p-3.5 text-sm text-[#52525B]">
            {isEn
              ? 'No check-ins recorded yet for this date.'
              : 'Belum ada absensi tercatat pada tanggal ini.'}
          </p>
        ) : (
          <div className="mt-3 divide-y divide-zinc-200">
            {selectedDayEntry.logsOnDay.map((log) => {
              const sw = swimmers.find((s) => s.id === log.swimmerId);
              const coach = coaches.find((c) => c.id === log.coachId);
              return (
                <div key={log.id} className="py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#09090B] tabular-nums">
                        {log.time}
                      </span>
                      <span className="font-semibold text-[#09090B]">
                        {sw?.name || log.swimmerId}
                      </span>
                      <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-xs font-semibold text-[#047857]">
                        {isEn ? 'Attended' : 'Selesai'}
                      </span>
                    </div>
                    <span className="text-xs text-[#52525B]">
                      {log.recordedBy}
                      {coach ? ` · ${coach.name}` : ''}
                    </span>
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

  return (
    <div className="space-y-5">
      {/* TIMEFRAME FILTER BAR & PERIOD STATS */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#09090B]">
              {isEn ? 'Active Schedule Timeline' : 'Jadwal Latihan Aktif'}
            </h2>
            <p className="font-mono text-xs text-[#52525B] tabular-nums">
              {startDate} {isEn ? 'to' : 's/d'} {endDate}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {rangeOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleSelectRange(opt.key)}
                className={`min-h-[42px] rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                  activeRange === opt.key
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-zinc-300 bg-white text-[#09090B] hover:bg-[#F4F4F5]'
                }`}
              >
                {isEn ? opt.labelEn : opt.labelId}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-zinc-200 pt-3">
          <div className="rounded-lg bg-[#F4F4F5] px-3 py-2.5">
            <p className="text-xs text-[#52525B]">{isEn ? 'Active Days' : 'Hari Aktif'}</p>
            <p className="font-mono text-lg font-semibold text-[#09090B] tabular-nums">
              {dayEntries.length}
            </p>
          </div>
          <div className="rounded-lg bg-[#F4F4F5] px-3 py-2.5">
            <p className="text-xs text-[#52525B]">{isEn ? 'Total Sessions' : 'Total Sesi'}</p>
            <p className="font-mono text-lg font-semibold text-[#09090B] tabular-nums">
              {totalScheduledInRange}
            </p>
          </div>
          <div className="rounded-lg bg-[#ECFDF5] px-3 py-2.5">
            <p className="text-xs text-[#047857]">{isEn ? 'Checked In' : 'Sudah Absen'}</p>
            <p className="font-mono text-lg font-semibold text-[#047857] tabular-nums">
              {totalLogsInRange}
            </p>
          </div>
        </div>
      </div>

      {/* MOBILE (< lg): LIST OR DAILY DETAIL WITH BACK */}
      <div className="lg:hidden">
        {!isMobileDayOpen ? (
          DayListContent
        ) : (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() =>
                goBack(
                  activeRange === 'week'
                    ? '/dashboard?tab=schedule'
                    : `/dashboard?tab=schedule&range=${activeRange}`
                )
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 text-sm font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'Back to Schedule' : 'Kembali ke Daftar Jadwal'}</span>
            </button>
            {DailyDetailPanel}
          </div>
        )}
      </div>

      {/* DESKTOP (>= lg): MASTER-DETAIL */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="max-h-[720px] overflow-y-auto pr-1 lg:col-span-5">{DayListContent}</div>
        <div className="lg:col-span-7">{DailyDetailPanel}</div>
      </div>
    </div>
  );
}
