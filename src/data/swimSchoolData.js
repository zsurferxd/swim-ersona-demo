export const STORAGE_KEY = 'ersona_swim_school_demo_v1';

export const ERSONA_WHATSAPP_URL =
  'https://wa.me/62895629460463?text=Halo%20Ersona%2C%20saya%20baru%20mencoba%20demo%20Ersona%20Swim%20School%20dan%20tertarik%20membuat%20sistem%20seperti%20ini.';
export const ERSONA_SITE_URL = 'https://ersona.site';

export const INITIAL_PACKAGES = [
  {
    id: 'private',
    name: 'Private',
    category: 'privat',
    price: 1500000,
    totalMeetings: 10,
    ratioId: '1 Coach 1 Siswa',
    ratioEn: '1 Coach 1 Student',
    ageRuleId: 'Usia minimal 6 tahun hingga lansia',
    ageRuleEn: 'Ages 6 through seniors',
    billingRuleId: 'Paket per 10 pertemuan',
    billingRuleEn: 'Per 10-session package',
    durationDays: 60,
    monthlyWindow: false,
    summaryId: 'Pendampingan personal satu pelatih untuk fokus teknik dasar, koreksi gaya, atau pemula dewasa.',
    summaryEn: 'One-on-one coaching focused on foundational strokes, technique correction, or adult beginners.',
  },
  {
    id: 'semi-private',
    name: 'Semi Private',
    category: 'privat',
    price: 2000000,
    totalMeetings: 10,
    ratioId: '1 Coach 2 Siswa',
    ratioEn: '1 Coach 2 Students',
    ageRuleId: 'Usia minimal 5 tahun hingga lansia',
    ageRuleEn: 'Ages 5 through seniors',
    billingRuleId: 'Paket per 10 pertemuan untuk 2 siswa',
    billingRuleEn: '10-session package for 2 students',
    durationDays: 60,
    monthlyWindow: false,
    summaryId: 'Latihan berdua bersama saudara, teman, atau orang tua dan anak dengan ritme yang seragam.',
    summaryEn: 'Shared pair sessions for siblings, friends, or parent and child learning at the same pace.',
  },
  {
    id: 'baby-swim',
    name: 'Baby Swim',
    category: 'anak',
    price: 1500000,
    totalMeetings: 10,
    ratioId: '1 Coach 1 Siswa',
    ratioEn: '1 Coach 1 Student',
    ageRuleId: 'Usia maksimal 5 tahun',
    ageRuleEn: 'Ages 5 and under',
    billingRuleId: 'Paket per 10 pertemuan',
    billingRuleEn: 'Per 10-session package',
    durationDays: 60,
    monthlyWindow: false,
    summaryId: 'Pengenalan air, keseimbangan, pernapasan, dan rasa percaya diri di kolam dangkal hangat.',
    summaryEn: 'Water comfort, buoyancy, breath control, and early pool confidence in a warm shallow pool.',
  },
  {
    id: 'reguler',
    name: 'Reguler',
    category: 'anak',
    price: 750000,
    totalMeetings: 8,
    ratioId: '1 Coach 4 Siswa',
    ratioEn: '1 Coach 4 Students',
    ageRuleId: 'Usia minimal 7 tahun',
    ageRuleEn: 'Ages 7 and up',
    billingRuleId: 'Paket per 8 pertemuan',
    billingRuleEn: 'Per 8-session package',
    durationDays: 45,
    monthlyWindow: false,
    summaryId: 'Kelas kelompok kecil maksimal empat siswa untuk menguasai empat gaya renang dan stamina.',
    summaryEn: 'Small group class of up to four students building four-stroke technique and stamina.',
  },
  {
    id: 'semi-prestasi',
    name: 'Semi Prestasi',
    category: 'prestasi',
    price: 500000,
    totalMeetings: 12,
    ratioId: 'Kelompok Pembinaan',
    ratioEn: 'Development Squad',
    ageRuleId: 'Minimal bisa 4 gaya renang',
    ageRuleEn: 'Basic mastery of 4 strokes required',
    billingRuleId: 'Bayar tanggal 1 sampai 10 di awal bulan',
    billingRuleEn: 'Pay on the 1st to 10th of each month',
    durationDays: 30,
    monthlyWindow: true,
    summaryId: 'Latihan rutin tiga kali sepekan untuk meningkatkan kecepatan putaran, napas, dan daya tahan.',
    summaryEn: 'Three weekly squad sessions focused on pacing, breathing efficiency, and turn technique.',
  },
  {
    id: 'prestasi',
    name: 'Prestasi',
    category: 'prestasi',
    price: 750000,
    totalMeetings: 20,
    ratioId: 'Kelompok Prestasi',
    ratioEn: 'Competitive Squad',
    ageRuleId: 'Sudah mahir 4 gaya renang',
    ageRuleEn: 'Proficient in all 4 strokes',
    billingRuleId: 'Bayar tanggal 1 sampai 10 di awal bulan',
    billingRuleEn: 'Pay on the 1st to 10th of each month',
    durationDays: 30,
    monthlyWindow: true,
    summaryId: 'Program intensif lima kali sepekan untuk persiapan kejuaraan dan catatan waktu kompetitif.',
    summaryEn: 'Five weekly high-volume sessions preparing swimmers for competition pacing and race starts.',
  },
];

export const TRAINING_BENEFITS = [
  {
    id: 'dasar',
    titleId: 'Teknik Dasar Renang',
    titleEn: 'Foundational Swimming Skills',
    descId: 'Belajar mengapung, meluncur, serta koordinasi gerakan tangan dan kaki secara bertahap.',
    descEn: 'Step-by-step floating, streamlining, and arm-to-leg kick coordination.',
  },
  {
    id: '4-gaya',
    titleId: 'Teknik 4 Gaya Renang',
    titleEn: 'Four Competitive Strokes',
    descId: 'Penguasaan gaya bebas, gaya dada, gaya punggung, hingga gaya kupu-kupu sesuai jenjang.',
    descEn: 'Structured progression across freestyle, breaststroke, backstroke, and butterfly.',
  },
  {
    id: 'napas',
    titleId: 'Latihan Pernapasan',
    titleEn: 'Breathing Rhythm Control',
    descId: 'Mengatur ritme tarikan dan buangan napas agar berenang lebih nyaman dan efisien.',
    descEn: 'Timed inhalation and underwater exhalation for relaxed, sustainable laps.',
  },
  {
    id: 'stamina',
    titleId: 'Stamina & Daya Tahan',
    titleEn: 'Stamina & Endurance',
    descId: 'Porsi latihan terarah untuk meningkatkan kebugaran jantung, paru, dan ketahanan tubuh.',
    descEn: 'Paced lap sets that build cardiovascular fitness and muscular endurance.',
  },
  {
    id: 'percaya-diri',
    titleId: 'Meningkatkan Kepercayaan Diri',
    titleEn: 'Water Confidence',
    descId: 'Membantu anak maupun peserta dewasa lebih berani, tenang, dan nyaman berada di dalam air.',
    descEn: 'Helping children and adult beginners feel calm, safe, and confident in the pool.',
  },
  {
    id: 'koordinasi',
    titleId: 'Koordinasi & Kelenturan Tubuh',
    titleEn: 'Body Coordination & Mobility',
    descId: 'Melatih keseimbangan tubuh di permukaan air, koordinasi gerak, dan kontrol postur.',
    descEn: 'Balanced body rotation, limb synchronization, and joint mobility in water.',
  },
  {
    id: 'water-safety',
    titleId: 'Water Safety',
    titleEn: 'Water Safety Basics',
    descId: 'Mengenalkan keterampilan dasar keselamatan diri dan respons aman saat menghadapi kondisi di air.',
    descEn: 'Essential self-rescue floating, treading, and calm pool awareness skills.',
  },
  {
    id: 'sesuai-kemampuan',
    titleId: 'Program Sesuai Kemampuan',
    titleEn: 'Level-Matched Coaching',
    descId: 'Materi latihan disesuaikan dengan usia, pengalaman renang, dan target masing-masing peserta.',
    descEn: 'Lesson plans tailored to each swimmer’s age group, comfort, and current ability.',
  },
];

export const POOL_SCHEDULE_SLOTS = [
  '07:00 - 08:00',
  '08:30 - 09:30',
  '10:00 - 11:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
  '17:00 - 18:00',
  '18:15 - 19:15',
];

export const WEEKDAY_OPTIONS = [
  { key: 'Senin', shortId: 'Sen', shortEn: 'Mon', labelEn: 'Monday' },
  { key: 'Selasa', shortId: 'Sel', shortEn: 'Tue', labelEn: 'Tuesday' },
  { key: 'Rabu', shortId: 'Rab', shortEn: 'Wed', labelEn: 'Wednesday' },
  { key: 'Kamis', shortId: 'Kam', shortEn: 'Thu', labelEn: 'Thursday' },
  { key: 'Jumat', shortId: 'Jum', shortEn: 'Fri', labelEn: 'Friday' },
  { key: 'Sabtu', shortId: 'Sab', shortEn: 'Sat', labelEn: 'Saturday' },
  { key: 'Minggu', shortId: 'Min', shortEn: 'Sun', labelEn: 'Sunday' },
];

const DAY_ALIAS_LIST = WEEKDAY_OPTIONS.map((d, index) => ({
  ...d,
  index,
  aliases: [
    d.key.toLowerCase(),
    d.shortId.toLowerCase(),
    d.shortEn.toLowerCase(),
    d.labelEn.toLowerCase(),
  ],
}));

function resolveWeekdayIndex(token) {
  const clean = (token || '').trim().toLowerCase();
  const match = DAY_ALIAS_LIST.find((d) => d.aliases.includes(clean));
  return match ? match.index : -1;
}

export function parseScheduleDays(scheduleStr) {
  const raw = (scheduleStr || '').trim();
  if (!raw) return [];
  if (/\b(setiap hari|tiap hari|every\s*day|daily)\b/i.test(raw)) {
    return WEEKDAY_OPTIONS.map((d) => d.key);
  }

  const selected = new Set();
  const rangeRegex = /\b([a-z]+)\s*(?:-|–|s\/d|sd|to)\s*([a-z]+)\b/gi;
  let rangeMatch;
  while ((rangeMatch = rangeRegex.exec(raw)) !== null) {
    const startIdx = resolveWeekdayIndex(rangeMatch[1]);
    const endIdx = resolveWeekdayIndex(rangeMatch[2]);
    if (startIdx !== -1 && endIdx !== -1) {
      let i = startIdx;
      while (true) {
        selected.add(WEEKDAY_OPTIONS[i].key);
        if (i === endIdx) break;
        i = (i + 1) % WEEKDAY_OPTIONS.length;
      }
    }
  }

  for (const d of DAY_ALIAS_LIST) {
    const pattern = new RegExp(`\\b(?:${d.aliases.join('|')})\\b`, 'i');
    if (pattern.test(raw)) {
      selected.add(d.key);
    }
  }

  return WEEKDAY_OPTIONS.map((d) => d.key).filter((key) => selected.has(key));
}

export function formatScheduleDays(selectedKeys) {
  const ordered = WEEKDAY_OPTIONS.map((d) => d.key).filter((k) => selectedKeys.includes(k));
  if (ordered.length === 0) return '';
  if (ordered.length === WEEKDAY_OPTIONS.length) return 'Setiap Hari';
  if (ordered.length === 1) return ordered[0];
  if (ordered.length === 2) return `${ordered[0]} & ${ordered[1]}`;

  const indices = ordered.map((k) => WEEKDAY_OPTIONS.findIndex((d) => d.key === k));
  const isContiguous = indices.every((idx, pos) => pos === 0 || idx === indices[pos - 1] + 1);
  if (isContiguous && ordered.length >= 4) {
    return `${ordered[0]} - ${ordered[ordered.length - 1]}`;
  }

  return ordered.join(', ');
}

export const POOL_ZONES = [
  'Kolam Hangat Anak 0.8m',
  'Kolam Utama Lintasan 1',
  'Kolam Utama Lintasan 2',
  'Kolam Utama Lintasan 3',
  'Kolam Prestasi 25m L4-L6',
];

export const DEMO_ACCOUNTS = [
  {
    role: 'member',
    username: 'member',
    password: 'member123',
    accountId: 'ACC-104',
    displayName: 'Nadia Sari',
    labelId: 'Member Keluarga',
    labelEn: 'Family Member',
    summaryId: 'Daftar peserta, cek sisa sesi, expired, & chat admin.',
    summaryEn: 'Register swimmers, check sessions, expiry & admin chat.',
  },
  {
    role: 'coach',
    username: 'coach',
    password: 'coach123',
    coachId: 'COACH-01',
    displayName: 'Coach Hendra Kusuma',
    labelId: 'Coach Pelatih',
    labelEn: 'Swim Coach',
    summaryId: 'Lihat jadwal mengajar & isi absensi murid.',
    summaryEn: 'View assigned schedule & submit attendance.',
  },
  {
    role: 'staf',
    username: 'staf',
    password: 'staf123',
    displayName: 'Rina Amelia',
    labelId: 'Staf Admin',
    labelEn: 'Admin Staff',
    summaryId: 'Atur jadwal, assign coach, absen, & balas chat.',
    summaryEn: 'Set schedules, assign coaches, attendance & chat.',
  },
  {
    role: 'owner',
    username: 'owner',
    password: 'owner123',
    displayName: 'Bagus Wijaya',
    labelId: 'Owner',
    labelEn: 'Owner',
    summaryId: 'Dashboard omzet, kas kolam, tarif, & kontrol staf.',
    summaryEn: 'Revenue dashboard, ledger, rates & staff controls.',
  },
];

export const INITIAL_COACHES = [
  {
    id: 'COACH-01',
    name: 'Coach Hendra Kusuma',
    specialtyId: 'Private, Reguler, dan Perbaikan 4 Gaya',
    specialtyEn: 'Private, Regular, and 4-Stroke Correction',
    poolZone: 'Kolam Utama Lintasan 1',
    activeDays: 'Selasa - Minggu',
    phoneDemo: '0812-0000-0201',
  },
  {
    id: 'COACH-02',
    name: 'Coach Rina Marlina',
    specialtyId: 'Baby Swim dan Anak Pemula',
    specialtyEn: 'Baby Swim and Early Childhood',
    poolZone: 'Kolam Hangat Anak 0.8m',
    activeDays: 'Selasa - Minggu',
    phoneDemo: '0812-0000-0202',
  },
  {
    id: 'COACH-03',
    name: 'Coach Bima Santoso',
    specialtyId: 'Semi Prestasi dan Prestasi Squad',
    specialtyEn: 'Development and Competitive Squads',
    poolZone: 'Kolam Prestasi 25m L4-L6',
    activeDays: 'Senin - Sabtu',
    phoneDemo: '0812-0000-0203',
  },
  {
    id: 'COACH-04',
    name: 'Coach Tara Putri',
    specialtyId: 'Semi Private dan Water Safety Dewasa',
    specialtyEn: 'Semi Private and Adult Water Safety',
    poolZone: 'Kolam Utama Lintasan 2',
    activeDays: 'Rabu - Minggu',
    phoneDemo: '0812-0000-0204',
  },
];

export const INITIAL_SWIMMERS = [
  {
    id: 'SWM-001',
    accountId: 'ACC-104',
    guardianName: 'Nadia Sari',
    guardianPhone: '0812-0000-0104',
    relationId: 'Anak pertama',
    relationEn: 'First child',
    name: 'Kenzie Pratama',
    age: 8,
    packageId: 'reguler',
    totalMeetings: 8,
    remainingMeetings: 3,
    startDate: '2026-11-12',
    expiresAt: '2026-12-28',
    coachId: 'COACH-01',
    scheduleDay: 'Selasa & Kamis',
    scheduleTime: '16:00 - 17:00',
    poolZone: 'Kolam Utama Lintasan 2',
    notes: 'Fokus menjaga ritme napas gaya bebas 25m',
    paymentStatus: 'Lunas',
  },
  {
    id: 'SWM-002',
    accountId: 'ACC-104',
    guardianName: 'Nadia Sari',
    guardianPhone: '0812-0000-0104',
    relationId: 'Anak kedua',
    relationEn: 'Second child',
    name: 'Alya Putri',
    age: 4,
    packageId: 'baby-swim',
    totalMeetings: 10,
    remainingMeetings: 7,
    startDate: '2026-11-19',
    expiresAt: '2027-01-18',
    coachId: 'COACH-02',
    scheduleDay: 'Sabtu Pagi',
    scheduleTime: '08:30 - 09:30',
    poolZone: 'Kolam Hangat Anak 0.8m',
    notes: 'Mulai berani memasukkan kepala ke air dan meluncur',
    paymentStatus: 'Lunas',
  },
  {
    id: 'SWM-003',
    accountId: 'ACC-104',
    guardianName: 'Nadia Sari',
    guardianPhone: '0812-0000-0104',
    relationId: 'Diri sendiri',
    relationEn: 'Self',
    name: 'Nadia Sari',
    age: 34,
    packageId: 'private',
    totalMeetings: 10,
    remainingMeetings: 6,
    startDate: '2026-11-06',
    expiresAt: '2027-01-05',
    coachId: 'COACH-01',
    scheduleDay: 'Rabu & Sabtu',
    scheduleTime: '07:00 - 08:00',
    poolZone: 'Kolam Utama Lintasan 1',
    notes: 'Target teknik gaya dada dan water treading',
    paymentStatus: 'Lunas',
  },
  {
    id: 'SWM-004',
    accountId: 'ACC-109',
    guardianName: 'Bapak Hendro',
    guardianPhone: '0812-0000-0109',
    relationId: 'Pasangan kakak adik',
    relationEn: 'Sibling pair',
    name: 'Raka & Rafa Pratama',
    age: 11,
    packageId: 'semi-private',
    totalMeetings: 10,
    remainingMeetings: 2,
    startDate: '2026-10-15',
    expiresAt: '2026-12-10',
    coachId: 'COACH-01',
    scheduleDay: 'Senin & Jumat',
    scheduleTime: '16:00 - 17:00',
    poolZone: 'Kolam Utama Lintasan 1',
    notes: 'Sisa 2 sesi, koordinasi gaya punggung sudah stabil',
    paymentStatus: 'Lunas',
  },
  {
    id: 'SWM-005',
    accountId: 'ACC-112',
    guardianName: 'Ibu Dewi Lestari',
    guardianPhone: '0812-0000-0112',
    relationId: 'Anak',
    relationEn: 'Child',
    name: 'Bintang Mahesa',
    age: 11,
    packageId: 'semi-prestasi',
    totalMeetings: 12,
    remainingMeetings: 9,
    startDate: '2026-12-01',
    expiresAt: '2026-12-31',
    coachId: 'COACH-03',
    scheduleDay: 'Selasa, Kamis, Sabtu',
    scheduleTime: '17:00 - 18:00',
    poolZone: 'Kolam Prestasi 25m L4-L6',
    notes: 'Pembayaran awal bulan Des tgl 1-10 lunas',
    paymentStatus: 'Lunas Des',
  },
  {
    id: 'SWM-006',
    accountId: 'ACC-115',
    guardianName: 'Ibu Melati',
    guardianPhone: '0812-0000-0115',
    relationId: 'Anak',
    relationEn: 'Child',
    name: 'Salsa Nabila',
    age: 14,
    packageId: 'prestasi',
    totalMeetings: 20,
    remainingMeetings: 14,
    startDate: '2026-12-01',
    expiresAt: '2026-12-31',
    coachId: 'COACH-03',
    scheduleDay: 'Senin - Jumat',
    scheduleTime: '17:00 - 18:00',
    poolZone: 'Kolam Prestasi 25m L4-L6',
    notes: 'Fokus catatan waktu 100m gaya bebas dan flip turn',
    paymentStatus: 'Lunas Des',
  },
  {
    id: 'SWM-007',
    accountId: 'ACC-118',
    guardianName: 'Pak Darmaji',
    guardianPhone: '0812-0000-0118',
    relationId: 'Diri sendiri',
    relationEn: 'Self',
    name: 'Darmaji Susanto',
    age: 61,
    packageId: 'private',
    totalMeetings: 10,
    remainingMeetings: 8,
    startDate: '2026-11-23',
    expiresAt: '2027-01-22',
    coachId: 'COACH-04',
    scheduleDay: 'Rabu & Sabtu',
    scheduleTime: '07:00 - 08:00',
    poolZone: 'Kolam Utama Lintasan 2',
    notes: 'Program pemulihan lutut dan renang santai lansia',
    paymentStatus: 'Lunas',
  },
  {
    id: 'SWM-008',
    accountId: 'ACC-121',
    guardianName: 'Ibu Karin Wijaya',
    guardianPhone: '0812-0000-0121',
    relationId: 'Anak',
    relationEn: 'Child',
    name: 'Kaira Wijaya',
    age: 6,
    packageId: 'private',
    totalMeetings: 10,
    remainingMeetings: 10,
    startDate: '2026-12-01',
    expiresAt: '2027-01-30',
    coachId: null,
    scheduleDay: 'Selasa & Kamis',
    scheduleTime: '15:00 - 16:00',
    poolZone: 'Kolam Utama Lintasan 1',
    notes: 'Pendaftar baru, menunggu penugasan coach oleh staf',
    paymentStatus: 'Lunas',
  },
  {
    id: 'SWM-009',
    accountId: 'ACC-125',
    guardianName: 'Bapak Arif Nugroho',
    guardianPhone: '0812-0000-0125',
    relationId: 'Anak',
    relationEn: 'Child',
    name: 'Fajar Nugroho',
    age: 9,
    packageId: 'reguler',
    totalMeetings: 8,
    remainingMeetings: 0,
    startDate: '2026-10-10',
    expiresAt: '2026-11-25',
    coachId: 'COACH-01',
    scheduleDay: 'Minggu Pagi',
    scheduleTime: '08:30 - 09:30',
    poolZone: 'Kolam Utama Lintasan 3',
    notes: 'Kuota 8 pertemuan selesai, siap perpanjangan paket baru',
    paymentStatus: 'Perlu Perpanjang',
  },
];

export const INITIAL_ATTENDANCE_LOGS = [
  {
    id: 'ATT-501',
    swimmerId: 'SWM-001',
    date: '2026-11-28',
    time: '16:00 - 17:00',
    status: 'Hadir',
    coachId: 'COACH-01',
    recordedBy: 'Coach Hendra Kusuma',
    notes: 'Meluncur 12m stabil, mulai latihan tarikan tangan gaya bebas.',
  },
  {
    id: 'ATT-502',
    swimmerId: 'SWM-001',
    date: '2026-11-24',
    time: '16:00 - 17:00',
    status: 'Hadir',
    coachId: 'COACH-01',
    recordedBy: 'Coach Hendra Kusuma',
    notes: 'Latihan pernapasan samping kanan tanpa berhenti.',
  },
  {
    id: 'ATT-503',
    swimmerId: 'SWM-002',
    date: '2026-11-28',
    time: '08:30 - 09:30',
    status: 'Hadir',
    coachId: 'COACH-02',
    recordedBy: 'Coach Rina Marlina',
    notes: 'Sudah senang bermain gelembung di air dan mengayun kaki dengan papan.',
  },
  {
    id: 'ATT-504',
    swimmerId: 'SWM-003',
    date: '2026-11-28',
    time: '07:00 - 08:00',
    status: 'Hadir',
    coachId: 'COACH-01',
    recordedBy: 'Coach Hendra Kusuma',
    notes: 'Koreksi koordinasi tendangan katak gaya dada 25m.',
  },
  {
    id: 'ATT-505',
    swimmerId: 'SWM-004',
    date: '2026-11-29',
    time: '16:00 - 17:00',
    status: 'Hadir',
    coachId: 'COACH-01',
    recordedBy: 'Coach Hendra Kusuma',
    notes: 'Latihan rotasi bahu gaya punggung dan daya tahan 4 lap.',
  },
  {
    id: 'ATT-506',
    swimmerId: 'SWM-005',
    date: '2026-12-01',
    time: '17:00 - 18:00',
    status: 'Hadir',
    coachId: 'COACH-03',
    recordedBy: 'Coach Bima Santoso',
    notes: 'Interval 6x50m gaya bebas dengan jeda 20 detik.',
  },
  {
    id: 'ATT-507',
    swimmerId: 'SWM-006',
    date: '2026-12-01',
    time: '17:00 - 18:00',
    status: 'Hadir',
    coachId: 'COACH-03',
    recordedBy: 'Coach Bima Santoso',
    notes: 'Drill start dari balok start dan teknik dolphin kick bawah air.',
  },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'MSG-101',
    accountId: 'ACC-104',
    senderRole: 'member',
    senderName: 'Nadia Sari',
    swimmerName: 'Kenzie Pratama',
    timestamp: '2026-11-30 14:20',
    text: 'Halo admin, minggu ini Kenzie izin tukar jadwal Kamis sore ke Sabtu jam 10:00 karena ada kegiatan sekolah.',
  },
  {
    id: 'MSG-102',
    accountId: 'ACC-104',
    senderRole: 'staf',
    senderName: 'Rina Amelia (Staf)',
    swimmerName: 'Kenzie Pratama',
    timestamp: '2026-11-30 14:35',
    text: 'Baik Bu Nadia, slot Sabtu 10:00 bersama Coach Hendra tersedia. Jadwal minggu ini sudah kami catat ya.',
  },
  {
    id: 'MSG-103',
    accountId: 'ACC-121',
    senderRole: 'member',
    senderName: 'Karin Wijaya',
    swimmerName: 'Kaira Wijaya',
    timestamp: '2026-12-01 09:15',
    text: 'Selamat pagi, saya baru mendaftarkan Kaira paket Private. Mohon info coach yang tersedia untuk Selasa sore.',
  },
];

export const INITIAL_LEDGER = [
  {
    id: 'TRX-301',
    date: '2026-12-01',
    type: 'income',
    category: 'Prestasi',
    description: 'Pembayaran awal bulan Salsa Nabila (20x Pertemuan)',
    amount: 750000,
  },
  {
    id: 'TRX-302',
    date: '2026-12-01',
    type: 'income',
    category: 'Semi Prestasi',
    description: 'Pembayaran awal bulan Bintang Mahesa (12x Pertemuan)',
    amount: 500000,
  },
  {
    id: 'TRX-303',
    date: '2026-12-01',
    type: 'income',
    category: 'Private',
    description: 'Pendaftaran baru Kaira Wijaya (10x Pertemuan)',
    amount: 1500000,
  },
  {
    id: 'TRX-304',
    date: '2026-11-23',
    type: 'income',
    category: 'Private',
    description: 'Paket Private Darmaji Susanto (10x Pertemuan)',
    amount: 1500000,
  },
  {
    id: 'TRX-305',
    date: '2026-11-19',
    type: 'income',
    category: 'Baby Swim',
    description: 'Paket Baby Swim Alya Putri (10x Pertemuan)',
    amount: 1500000,
  },
  {
    id: 'TRX-306',
    date: '2026-11-12',
    type: 'income',
    category: 'Reguler',
    description: 'Paket Reguler Kenzie Pratama (8x Pertemuan)',
    amount: 750000,
  },
  {
    id: 'TRX-307',
    date: '2026-11-29',
    type: 'expense',
    category: 'Perawatan Kolam',
    description: 'Kaporit, penstabil pH air, dan test kit mingguan',
    amount: 420000,
  },
  {
    id: 'TRX-308',
    date: '2026-11-30',
    type: 'expense',
    category: 'Perlengkapan',
    description: 'Tambah 6 papan luncur dan kacamata latihan cadangan',
    amount: 540000,
  },
];

export function formatRupiah(amount) {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;
}

export function getMeetingProgress(swimmer) {
  // Older saved records only have a package size and a remaining balance.
  const limit = Math.max(swimmer.meetingLimit ?? swimmer.totalMeetings, swimmer.remainingMeetings);
  return { used: limit - swimmer.remainingMeetings, limit };
}

export function formatMeetingProgress(swimmer) {
  const { used, limit } = getMeetingProgress(swimmer);
  return `${used}/${limit}`;
}

export function getSwimmerStatus(swimmer, referenceDate = '2026-12-01') {
  if (!swimmer) return 'Aktif';
  if (swimmer.remainingMeetings <= 0 || swimmer.expiresAt < referenceDate) {
    return 'Expired';
  }
  const exp = new Date(`${swimmer.expiresAt}T00:00:00`);
  const ref = new Date(`${referenceDate}T00:00:00`);
  const daysLeft = Math.ceil((exp - ref) / (1000 * 60 * 60 * 24));
  if (swimmer.remainingMeetings <= 2 || daysLeft <= 10) {
    return 'Hampir Habis';
  }
  return 'Aktif';
}

export function getDaysRemaining(expiresAt, referenceDate = '2026-12-01') {
  const exp = new Date(`${expiresAt}T00:00:00`);
  const ref = new Date(`${referenceDate}T00:00:00`);
  return Math.ceil((exp - ref) / (1000 * 60 * 60 * 24));
}

export function addDaysToDate(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
