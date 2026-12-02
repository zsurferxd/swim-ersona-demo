---
trigger: model_decision
description: Gunakan HANYA saat mengerjakan proyek demo sistem operasional bisnis milik Ersona (ersona.site), seperti demo les berenang, kafe, gym, klinik, atau toko. Abaikan untuk proyek non-Ersona.
---

# Rules Proyek Demo — Ersona (`ersona.site`)

> **Cara pakai di workspace baru:** Salin file ini ke `.agents/rules/ersona-demo.md` di workspace demo baru Anda agar otomatis aktif di setiap percakapan, atau sebut `@ERSONA_DEMO_RULES.md` di prompt pertama.

---

## 1. Identitas Brand Induk (Ersona)
- **Brand:** **Ersona** — pembuat sistem operasional bisnis custom berbasis web untuk UMKM, toko, kafe, studio, tempat kursus/les, klinik, dan kantor.
- **Website Utama:** `https://ersona.site`
- **Kontak Resmi:**
  - WhatsApp: `0895629460463` (`https://wa.me/62895629460463`)
  - Email: `support@ersona.site`
- **Keterhubungan Wajib di Setiap Demo:**
  - Setiap aplikasi demo harus membawa identitas halus Ersona (misalnya badge `Live Demo · Ersona` di pojok bawah sidebar atau header) dan tombol/tautan **"Buat Sistem Seperti Ini"** / **"Konsultasi via WhatsApp"** yang mengarah ke `https://wa.me/62895629460463` dan `https://ersona.site`.

---

## 2. Standar Visual & Desain UI
- **1 Tema Terang Tunggal (Editorial Clean):**
  - Latar kanvas `#FFFFFF`, band/kartu sekunder `#F4F4F5`, border halus `#E4E4E7`.
  - Teks judul `#09090B`, teks isi `#52525B`, teks sekunder `#71717A`.
  - Blok kontras/sidebar & tombol utama obsidian `#121512`; aksen aktif/sorotan amber `#D06512` / `#A84805`; status positif `#059669`.
  - Jangan tambahkan toggle dark mode kecuali diminta khusus.
- **Tipografi:**
  - Display / Judul: `Bricolage Grotesque`
  - Body / UI: `Onest`
  - Angka, nominal uang, kode, jam, & badge teknis: `JetBrains Mono` (gunakan `tabular-nums` untuk tabel & nominal).
- **Layout Responsif:**
  - Desktop: Sidebar kiri `#121512` atau top navigation yang ringkas, maksimal 4–6 menu utama sesuai alur kerja nyata.
  - Mobile (`390px`): Bottom navigation bar atau drawer menu yang rapi dengan area sentuh minimal `44px`.

---

## 3. Pengalaman Live Demo (Siap Pakai Tanpa Login Rumit)
- **Langsung Bisa Dicoba:** Calon klien harus bisa langsung klik, tambah data, catat transaksi, dan lihat rekap di browser tanpa form login/registrasi (gunakan state lokal / `localStorage` dengan tombol *Reset Data Demo* bila perlu).
- **Sudah Terisi Data Contoh yang Realistis:** Jangan tampilkan tabel atau dashboard kosong saat pertama dibuka. Isi dengan contoh data yang relevan sesuai industrinya:
  - *Contoh Les Berenang:* jadwal sesi & kolam, daftar murid & sisa pertemuan, absensi pelatih, tagihan paket bulanan.
  - *Contoh Kafe / Resto:* daftar menu & stok bahan, kasir POS (Tunai/QRIS), riwayat struk, tutup shift kasir.
  - *Contoh Klinik / Studio / Bengkel:* antrean/booking, riwayat layanan, kasir, rekap omzet harian.
- **Dwibahasa (`ID` / `EN`):** Sediakan switcher ringkas `ID / EN` di pojok kanan atas dengan bahasa Indonesia sebagai default.

---

## 4. Aturan Copywriting & Kejujuran
- **Bahasa Manusiawi:** Pakai istilah sehari-hari pemilik usaha & staf kasir/admin (misal: *Omzet, Tutup Shift, Sisa Pertemuan, Stok Gudang*), hindari jargon teknis dan hindari tanda kurung `(...)` yang tidak perlu.
- **Privasi & Tanpa Rekaan:** Jangan pernah memakai data pribadi klien nyata, dan dilarang menampilkan testimoni palsu atau klaim statistik yang mengada-ada.

---

## 5. Standar Teknis & Deployment
- **Stack:** React + Vite + Tailwind CSS (ringan, cepat dibuka di HP maupun laptop).
- **Target Deploy:** Cloudflare Pages / Workers Static Assets (`wrangler.json` dengan output `./dist` dan `"not_found_handling": "single-page-application"`), disiapkan untuk subdomain `<nama-demo>.ersona.site`.

---

## 6. Skills yang Digunakan
Saat membangun atau memoles UI & copywriting demo, gunakan skill berikut (baca `SKILL.md`-nya sebelum mulai bila tersedia di workspace/global):
- **`impeccable`** — standar UI/UX, hierarchy, responsive, dan final polish.
- **`design-taste-frontend`** — komposisi layout editorial yang bersih dan tidak generik.
- **`antislop` & `antislop-copywriting`** (atau **`no-ai-slop`**) — menjaga bahasa UI tetap natural, manusiawi, dan bebas pola tulisan AI generik.
