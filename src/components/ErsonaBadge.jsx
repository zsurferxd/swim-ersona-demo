import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { ERSONA_SITE_URL, ERSONA_WHATSAPP_URL } from '../data/swimSchoolData';
import { COPY } from '../locales/translations';
import { useSwimApp } from '../context/SwimAppContext';

export default function ErsonaBadge({ dark = true, compact = false }) {
  const { language } = useSwimApp();
  const c = COPY[language].portal;

  if (compact) {
    return (
      <div
        className={`rounded-lg border p-3 ${
          dark
            ? 'border-zinc-800 bg-[#181C18] text-zinc-200'
            : 'border-zinc-200 bg-[#F4F4F5] text-[#09090B]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <img
              src="/ersona-logo.svg"
              alt="Logo Ersona"
              width={18}
              height={18}
              className="h-4.5 w-4.5 shrink-0 object-contain"
            />
            <span className="font-mono text-xs font-medium">{c.liveDemoBadge}</span>
          </span>
          <a
            href={ERSONA_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#2DD4BF] hover:underline"
          >
            {c.visitErsona}
          </a>
        </div>
        <a
          href={ERSONA_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md bg-[#0F766E] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#115E59]"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" strokeWidth={1.75} />
          <span>{c.buildLikeThis}</span>
        </a>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border p-5 ${
        dark ? 'border-zinc-800 bg-[#181C18] text-white' : 'border-zinc-200 bg-white text-[#09090B]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2">
          <img
            src="/ersona-logo.svg"
            alt="Logo Ersona"
            width={22}
            height={22}
            className="h-5.5 w-5.5 shrink-0 object-contain"
          />
          <span className={`font-mono text-xs font-medium ${dark ? 'text-[#2DD4BF]' : 'text-[#0F766E]'}`}>
            {c.liveDemoBadge}
          </span>
        </span>
        <a
          href={ERSONA_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 text-xs font-medium hover:underline ${
            dark ? 'text-zinc-300' : 'text-[#52525B]'
          }`}
        >
          <span>{c.visitErsona}</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-4">
        <a
          href={ERSONA_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
          <span>{c.buildLikeThis}</span>
        </a>
      </div>
    </div>
  );
}
