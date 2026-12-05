import React, { useState } from 'react';
import { useSwimApp } from '../context/SwimAppContext';

const fieldClass =
  'mt-2 w-full rounded-lg border border-zinc-400 bg-white px-3 py-2.5 text-base text-[#09090B] focus:border-[#0F766E] focus:outline-2 focus:outline-[#0F766E]';

export default function ContactRequestForm({ packageId, onPackageChange }) {
  const { isEn, packages, submitContactRequest } = useSwimApp();
  const [feedback, setFeedback] = useState(null);

  const errors = {
    name: isEn ? 'Enter your name.' : 'Isi nama yang bisa kami hubungi.',
    phone: isEn
      ? 'Enter an Indonesian mobile number, e.g. 0812 0000 1234.'
      : 'Masukkan nomor HP Indonesia, misalnya 0812 0000 1234.',
    storage: isEn
      ? 'Your request could not be saved. Check your browser storage and try again.'
      : 'Permintaan belum tersimpan. Periksa pengaturan penyimpanan browser dan coba lagi.',
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = submitContactRequest(Object.fromEntries(new FormData(form)));
    setFeedback(result);
    if (result === 'saved') {
      form.reset();
      onPackageChange('');
    }
    if (result === 'name' || result === 'phone') form.elements.namedItem(result).focus();
  };

  return (
    <section
      id="minat"
      aria-labelledby="contact-request-heading"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-zinc-200 bg-[#F4F4F5] py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 id="contact-request-heading" className="font-display text-3xl font-semibold text-[#09090B] sm:text-4xl">
            {isEn ? 'Interested in swimming lessons?' : 'Tertarik Ikut Les Renang?'}
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[#52525B]">
            {isEn
              ? 'Leave your contact details so our team can help you choose a program and schedule over WhatsApp.'
              : 'Tinggalkan kontakmu agar admin bisa membantu memilih program dan jadwal lewat WhatsApp.'}
          </p>
          <p id="contact-request-demo-note" className="mt-5 max-w-md border-l-2 border-[#0F766E] pl-3 text-sm text-[#52525B]">
            {isEn
              ? 'Demo: use sample details. Requests stay in this browser.'
              : 'Demo: gunakan data contoh. Permintaan hanya tersimpan di browser ini.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          onChange={() => setFeedback(null)}
          aria-describedby="contact-request-demo-note"
          className="grid gap-4 rounded-xl border border-zinc-200 bg-white p-5 text-sm font-medium text-[#09090B] sm:grid-cols-2 sm:p-6 lg:col-span-7"
        >
          <label>
            {isEn ? 'Your name' : 'Nama yang bisa dihubungi'}
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={80}
              aria-invalid={feedback === 'name' || undefined}
              aria-describedby={feedback === 'name' ? 'request-name-error' : undefined}
              className={fieldClass}
            />
            {feedback === 'name' && <span id="request-name-error" role="alert" className="mt-2 block text-red-700">{errors.name}</span>}
          </label>
          <label>
            {isEn ? 'WhatsApp number' : 'Nomor WhatsApp'}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={30}
              placeholder="0812 0000 1234"
              aria-invalid={feedback === 'phone' || undefined}
              aria-describedby={feedback === 'phone' ? 'request-phone-error' : undefined}
              className={fieldClass}
            />
            {feedback === 'phone' && <span id="request-phone-error" role="alert" className="mt-2 block text-red-700">{errors.phone}</span>}
          </label>
          <label className="sm:col-span-2">
            {isEn ? 'Program of interest (optional)' : 'Program yang diminati (opsional)'}
            <select
              name="packageId"
              value={packageId}
              onChange={(event) => onPackageChange(event.target.value)}
              className={fieldClass}
            >
              <option value="">{isEn ? 'Still deciding' : 'Belum menentukan'}</option>
              {packages.map((pkg) => <option key={pkg.id} value={pkg.id}>{pkg.name}</option>)}
            </select>
          </label>
          <label className="sm:col-span-2">
            {isEn ? 'Message (optional)' : 'Pesan (opsional)'}
            <textarea name="message" rows={3} maxLength={400} className={fieldClass} />
          </label>
          <div className="space-y-3 sm:col-span-2">
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-lg bg-[#0F766E] px-5 py-2.5 font-semibold text-white hover:bg-[#115E59] sm:w-auto"
            >
              {isEn ? 'Request a Callback' : 'Minta Dihubungi'}
            </button>
            <div role="status" className={feedback === 'storage' ? 'text-red-700' : 'text-[#115E59]'}>
              {feedback === 'saved' && (isEn
                ? 'Request saved. View it in the Staff or Owner demo portal.'
                : 'Permintaan tersimpan. Lihat di portal demo Staf atau Owner.')}
              {feedback === 'storage' && errors.storage}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
