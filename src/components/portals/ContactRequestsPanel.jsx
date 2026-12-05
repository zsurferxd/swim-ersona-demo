import React, { useState } from 'react';
import { Inbox, MessageCircle } from 'lucide-react';
import { useSwimApp } from '../../context/SwimAppContext';
import { CONTACT_REQUEST_STATUSES } from '../../data/contactRequests';

const selectClass = 'min-h-[44px] rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]';

export default function ContactRequestsPanel() {
  const { isEn, contactRequests, updateContactRequestStatus } = useSwimApp();
  const [statusFilter, setStatusFilter] = useState('all');
  const [feedback, setFeedback] = useState(null);
  const dateFormat = new Intl.DateTimeFormat(isEn ? 'en-GB' : 'id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const visibleRequests = statusFilter === 'all'
    ? contactRequests
    : contactRequests.filter((request) => request.status === statusFilter);
  const statusOptions = CONTACT_REQUEST_STATUSES.map((status) => (
    <option key={status.id} value={status.id}>{isEn ? status.labelEn : status.labelId}</option>
  ));

  const handleStatusChange = (requestId, status) => {
    const saved = updateContactRequestStatus(requestId, status);
    setFeedback(saved ? 'saved' : 'error');
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-white">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 p-4 sm:p-5">
        <p className="max-w-xl text-sm text-[#52525B]">
          {isEn
            ? 'People who asked to be contacted through the landing page. Update their status after following up.'
            : 'Calon peserta yang minta dihubungi lewat halaman depan. Ubah status setelah ditindaklanjuti.'}
        </p>
        <label className="grid gap-1 text-sm font-medium text-[#09090B]">
          {isEn ? 'Filter by status' : 'Filter status'}
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className={selectClass}>
            <option value="all">{isEn ? 'All statuses' : 'Semua status'}</option>
            {statusOptions}
          </select>
        </label>
      </div>

      <div role="status" className={feedback === 'error' ? 'text-sm text-red-700' : 'text-sm text-[#115E59]'}>
        {feedback === 'saved' && <p className="px-4 pt-3 sm:px-5">{isEn ? 'Status saved.' : 'Status tersimpan.'}</p>}
        {feedback === 'error' && <p className="px-4 pt-3 sm:px-5">{isEn ? 'Could not save the status. Please try again.' : 'Status belum tersimpan. Silakan coba lagi.'}</p>}
      </div>

      {visibleRequests.length === 0 ? (
        <div className="px-5 py-9 text-center text-sm text-[#52525B]">
          <Inbox className="mx-auto mb-2 size-6 text-[#0F766E]" aria-hidden="true" strokeWidth={1.75} />
          {statusFilter === 'all'
            ? (isEn ? 'No contact requests yet.' : 'Belum ada permintaan masuk.')
            : (isEn ? 'No requests with this status.' : 'Tidak ada permintaan dengan status ini.')}
        </div>
      ) : (
        <ul className="divide-y divide-zinc-200">
          {visibleRequests.map((request) => {
            const greeting = isEn
              ? `Hi ${request.name}, this is Ersona Swim School. Thanks for your interest in our swimming lessons!`
              : `Halo ${request.name}, kami dari Ersona Swim School. Terima kasih sudah tertarik ikut les renang!`;
            const whatsappUrl = `https://wa.me/${request.whatsapp}?text=${encodeURIComponent(greeting)}`;

            return (
              <li key={request.id} className="grid gap-4 p-4 sm:p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div className="min-w-0">
                  <h2 className="break-words font-display text-lg font-semibold text-[#09090B]">{request.name}</h2>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[#52525B]">
                    <span className="font-mono">+{request.whatsapp}</span>
                    <span>{request.packageName || (isEn ? 'Program undecided' : 'Program belum ditentukan')}</span>
                    <time dateTime={request.createdAt}>{dateFormat.format(new Date(request.createdAt))}</time>
                  </div>
                  {request.message && <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[#52525B]">{request.message}</p>}
                </div>
                <div className="flex flex-wrap items-end gap-2">
                  <label className="grid gap-1 text-xs font-medium text-[#09090B]">
                    Status
                    <select
                      aria-label={isEn ? `Status for ${request.name}` : `Status ${request.name}`}
                      value={request.status}
                      onChange={(event) => handleStatusChange(request.id, event.target.value)}
                      className={selectClass}
                    >
                      {statusOptions}
                    </select>
                  </label>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={isEn ? `Contact ${request.name} on WhatsApp` : `Hubungi ${request.name} via WhatsApp`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F766E] px-3 text-sm font-semibold text-white hover:bg-[#115E59]"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" strokeWidth={1.75} />
                    WhatsApp
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
