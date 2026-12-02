import React, { useId } from 'react';
import { WEEKDAY_OPTIONS, formatScheduleDays, parseScheduleDays } from '../data/swimSchoolData';

/**
 * Multi-day toggle strip paired with a custom schedule input so admins
 * and members can pick any combination of days or write custom rules.
 */
export default function ScheduleDayPicker({
  id,
  label,
  value,
  onChange,
  isEn = false,
  hasError = false,
}) {
  const autoId = useId();
  const inputId = id ? `${id}-${autoId}` : autoId;
  const selectedDays = parseScheduleDays(value);

  const toggleDay = (dayKey) => {
    const nextKeys = selectedDays.includes(dayKey)
      ? selectedDays.filter((k) => k !== dayKey)
      : [...selectedDays, dayKey];
    onChange(formatScheduleDays(nextKeys));
  };

  return (
    <div>
      <label htmlFor={inputId} className="block text-xs font-semibold text-[#09090B] sm:text-sm">
        {label}
      </label>

      <div
        role="group"
        aria-label={label}
        className="mt-1.5 grid grid-cols-4 gap-1.5 sm:grid-cols-7"
      >
        {WEEKDAY_OPTIONS.map((day) => {
          const active = selectedDays.includes(day.key);
          const chipLabel = isEn ? day.shortEn : day.shortId;
          const fullLabel = isEn ? day.labelEn : day.key;
          return (
            <button
              key={day.key}
              type="button"
              onClick={() => toggleDay(day.key)}
              aria-pressed={active}
              aria-label={fullLabel}
              className={`min-h-[44px] rounded-lg border px-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-zinc-300 bg-white text-[#09090B] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
              }`}
            >
              {chipLabel}
            </button>
          );
        })}
      </div>

      <input
        id={inputId}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={hasError}
        placeholder={isEn ? 'Or type custom days, e.g. Flexible' : 'Atau tulis jadwal custom, mis. Fleksibel'}
        className="mt-2 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B] placeholder:text-zinc-400"
      />
    </div>
  );
}
