# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: React + Vite + Tailwind CSS v4 (Static SPA per ERSONA_DEMO_RULES.md, output `./dist` for Cloudflare Pages / Workers Static Assets).

## Users

1. **Member (Orang Tua / Wali / Peserta Mandiri):** mendaftarkan satu atau beberapa peserta (anak, keluarga, maupun diri sendiri) dalam satu akun, memantau tanggal kedaluwarsa dan sisa pertemuan, melihat riwayat pertemuan, serta mengirim pesan ke admin (termasuk pengajuan ganti jadwal).
2. **Coach (Pelatih Renang):** melihat daftar peserta yang ditugaskan beserta jam sesi dan programnya, serta mengisi absensi pertemuan yang telah dijalankan.
3. **Staf Operasional:** melihat daftar member aktif dan detailnya, mengatur atau mengubah jadwal latihan, mencatat atau mengatur absensi peserta, menugaskan peserta ke coach, serta membalas chat member.
4. **Owner (Pemilik Les Renang):** memantau ringkasan dashboard usaha (peserta aktif, paket hampir habis, pendapatan, beban sesi coach) sekaligus memiliki akses kontrol penuh seperti staf termasuk pengaturan jadwal dan tarif.

## Product Purpose

Web app demo **Ersona Swim School** bergaya klub kebugaran modern yang menggabungkan halaman profil publik (program, daftar harga resmi dari poster, dan manfaat latihan) dengan portal operasional multi-peran (Member, Coach, Staf, Owner) dalam satu aplikasi interaktif berbasis browser.

## Positioning

Demo operasional khusus les renang buatan **Ersona** (`ersona.site`) yang memperlihatkan alur nyata dari halaman depan calon murid hingga absensi coach di pinggir kolam dan kontrol staf/owner, langsung dapat dicoba di browser tanpa backend maupun registrasi rumit.

## Operating Context

- Halaman utama (`Persuade`) memperkenalkan **Ersona Swim School**, 8 manfaat program latihan, dan 6 paket harga dari poster referensi (`Private`, `Semi Private`, `Baby Swim`, `Reguler`, `Semi Prestasi`, `Prestasi`), dengan tombol masuk ke portal demo.
- Halaman Login menyediakan info kredensial demo yang tertulis terbuka beserta tombol masuk cepat 1-klik untuk 4 peran (`member`, `coach`, `staf`, `owner`).
- Portal operasional (`Operate`) menyimpan seluruh perubahan data di `localStorage` sehingga tindakan antar-peran saling terhubung secara nyata (absensi coach langsung mengurangi sisa pertemuan di akun member; penugasan coach oleh staf langsung muncul di jadwal coach; chat member masuk ke kotak masuk staf), dilengkapi tombol Reset Data Demo dan switcher bahasa `ID / EN`.

## Capabilities and Constraints

- **Data Paket Harga (dari poster yang diberikan):**
  - Private: Rp 1.500.000, 10x pertemuan, 1 coach 1 siswa, usia minimal 6 tahun sampai lansia.
  - Semi Private: Rp 2.000.000, 10x pertemuan, 1 coach 2 siswa, usia minimal 5 tahun sampai lansia.
  - Baby Swim: Rp 1.500.000, 10x pertemuan, 1 coach 1 siswa, usia maksimal 5 tahun.
  - Reguler: Rp 750.000, 8x pertemuan, 1 coach 4 siswa, usia minimal 7 tahun.
  - Semi Prestasi: Rp 500.000, bayar tanggal 1-10 di awal bulan, 12x pertemuan, minimal bisa 4 gaya renang.
  - Prestasi: Rp 750.000, bayar tanggal 1-10 di awal bulan, 20x pertemuan, sudah mahir 4 gaya renang.
- **8 Manfaat Program (dari poster):** Teknik Dasar Renang, Teknik 4 Gaya Renang, Latihan Pernapasan, Meningkatkan Stamina & Daya Tahan, Meningkatkan Kepercayaan Diri, Koordinasi & Kelenturan Tubuh, Water Safety, Program Sesuai Kemampuan.
- **Privasi & Kejujuran:** Semua data peserta, coach, transaksi, dan jadwal adalah data simulasi demo tanpa memakai data pribadi klien nyata maupun testimoni/statistik fiktif.
- **Identitas Brand Induk (Ersona):** Badge `Live Demo · Ersona` dan tautan ke `https://wa.me/62895629460463` serta `https://ersona.site`.

## Brand Commitments

- **Nama Demo:** Ersona Swim School (powered by Ersona).
- **Struktur & Tipografi Ersona:** Satu tema terang tunggal (`#FFFFFF` kanvas, `#F4F4F5` band sekunder, `#121512` obsidian sidebar & tombol kontras) dengan tipografi `Bricolage Grotesque` (judul), `Onest` (UI/teks), dan `JetBrains Mono` (angka tabular, kode peserta, nominal harga, jam sesi).
- **Aksen Swim School:** Aksen utama biru kolam/teal (`#0F766E`, hover `#115E59`) yang terverifikasi kontras WCAG AA di atas latar terang dan gelap (`#2DD4BF` di atas `#121512`).
- **Dwibahasa:** Switcher `ID / EN` dengan bahasa Indonesia sebagai default.

## Evidence on Hand

- `e:\Ersona\ERSONA_DEMO_RULES.md`: aturan brand induk Ersona, tipografi, tata letak responsif, dan standar teknis.
- `e:\Ersona\DESIGN.md` & `e:\Ersona\src\assets\fonts\`: aset font self-hosted dan logo resmi Ersona.
- Poster harga les renang yang diunggah pengguna (6 paket program dan 8 poin manfaat).

## Product Principles

1. **Alur Lintas Peran Nyata:** Setiap perubahan data oleh Member, Coach, Staf, maupun Owner langsung memengaruhi tampilan peran lain di sesi yang sama.
2. **Satu Akun Keluarga, Banyak Peserta:** Portal Member memisahkan akun pemegang login dari daftar peserta renang agar orang tua dapat mengelola anak maupun dirinya sendiri.
3. **Instan Dicoba, Jelas Kredensialnya:** Halaman login menampilkan username dan password demo secara terbuka serta menyediakan akses masuk cepat 1-klik.
4. **Bahasa Operasional Manusiawi:** Istilah harian les renang (*Sisa Pertemuan, Masa Aktif, Isi Absen, Atur Jadwal*) tanpa jargon teknis atau tanda kurung berlebihan.
