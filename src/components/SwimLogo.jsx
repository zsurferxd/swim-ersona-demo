import React from 'react';

export default function SwimLogo({ inverted = false, size = 'md', showSub = false, subText = 'Swim School' }) {
  const sizes = {
    sm: { box: 'w-7 h-7 sm:w-8 sm:h-8', text: 'text-sm sm:text-base', sub: 'text-xs' },
    md: {
      box: 'w-6 h-6 min-[360px]:w-8 min-[360px]:h-8 sm:w-9 sm:h-9',
      text: 'text-xs min-[360px]:text-base sm:text-lg',
      sub: 'text-xs',
    },
    lg: { box: 'w-9 h-9 sm:w-11 sm:h-11', text: 'text-lg sm:text-xl', sub: 'text-xs' },
  };
  const cfg = sizes[size] || sizes.md;

  return (
    <span className="inline-flex min-w-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${cfg.box} shrink-0 rounded-lg`}
      >
        <rect width="64" height="64" rx="14" fill={inverted ? '#1E2422' : '#121512'} />
        <path
          d="M14 23C18.5 23 20.5 19 25 19C29.5 19 31.5 23 36 23C40.5 23 42.5 19 47 19C48.5 19 49.8 19.4 50.8 20.1"
          stroke="#2DD4BF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M14 34C18.5 34 20.5 30 25 30C29.5 30 31.5 34 36 34C40.5 34 42.5 30 47 30C48.5 30 49.8 30.4 50.8 31.1"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M14 45C18.5 45 20.5 41 25 41C29.5 41 31.5 45 36 45C40.5 45 42.5 41 47 41C48.5 41 49.8 41.4 50.8 42.1"
          stroke="#2DD4BF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight whitespace-nowrap ${cfg.text} ${
            inverted ? 'text-white' : 'text-[#09090B]'
          }`}
        >
          Ersona Swim School
        </span>
        {showSub && (
          <span
            className={`mt-0.5 hidden sm:block font-sans font-medium whitespace-nowrap ${cfg.sub} ${
              inverted ? 'text-zinc-300' : 'text-[#52525B]'
            }`}
          >
            {subText}
          </span>
        )}
      </span>
    </span>
  );
}
