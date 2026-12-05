import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  STORAGE_KEY,
  INITIAL_PACKAGES,
  INITIAL_COACHES,
  INITIAL_SWIMMERS,
  INITIAL_ATTENDANCE_LOGS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_LEDGER,
  DEMO_ACCOUNTS,
  addDaysToDate,
  getMeetingProgress,
} from '../data/swimSchoolData';
import {
  CONTACT_REQUESTS_KEY,
  CONTACT_REQUEST_STATUSES,
  normalizeWhatsAppNumber,
  readContactRequests,
} from '../data/contactRequests';

const SwimAppContext = createContext(null);

function loadContactRequests() {
  try {
    return readContactRequests();
  } catch {
    return [];
  }
}

function createInitialState() {
  return {
    language: 'id',
    currentUser: null,
    packages: INITIAL_PACKAGES,
    coaches: INITIAL_COACHES,
    swimmers: INITIAL_SWIMMERS,
    attendanceLogs: INITIAL_ATTENDANCE_LOGS,
    chatMessages: INITIAL_CHAT_MESSAGES,
    ledger: INITIAL_LEDGER,
  };
}

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      packages: Array.isArray(parsed.packages) && parsed.packages.length ? parsed.packages : base.packages,
      coaches: Array.isArray(parsed.coaches) && parsed.coaches.length ? parsed.coaches : base.coaches,
      swimmers: Array.isArray(parsed.swimmers) ? parsed.swimmers : base.swimmers,
      attendanceLogs: Array.isArray(parsed.attendanceLogs) ? parsed.attendanceLogs : base.attendanceLogs,
      chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : base.chatMessages,
      ledger: Array.isArray(parsed.ledger) ? parsed.ledger : base.ledger,
    };
  } catch {
    return createInitialState();
  }
}

export function SwimAppProvider({ children }) {
  const [state, setState] = useState(loadPersistedState);
  const [contactRequests, setContactRequests] = useState(loadContactRequests);

  useEffect(() => {
    const syncContactRequests = (event) => {
      if (event.key === CONTACT_REQUESTS_KEY || event.key === null) {
        setContactRequests(loadContactRequests());
      }
    };
    window.addEventListener('storage', syncContactRequests);
    return () => window.removeEventListener('storage', syncContactRequests);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.language === 'en' ? 'en' : 'id';
  }, [state.language]);

  const setLanguage = (lang) => {
    setState((prev) => ({ ...prev, language: lang === 'en' ? 'en' : 'id' }));
  };

  const loginWithCredentials = (usernameInput, passwordInput) => {
    const uname = String(usernameInput || '').trim().toLowerCase();
    const pass = String(passwordInput || '').trim();
    const matched = DEMO_ACCOUNTS.find(
      (acc) => acc.username === uname && acc.password === pass
    );
    if (!matched) {
      return { ok: false };
    }
    setState((prev) => ({ ...prev, currentUser: matched }));
    return { ok: true, user: matched };
  };

  const quickLogin = (role) => {
    const matched = DEMO_ACCOUNTS.find((acc) => acc.role === role);
    if (!matched) return false;
    setState((prev) => ({ ...prev, currentUser: matched }));
    return true;
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUser: null }));
  };

  const registerSwimmer = ({
    accountId,
    guardianName,
    guardianPhone,
    relationId,
    relationEn,
    name,
    age,
    packageId,
    scheduleDay,
    scheduleTime,
    poolZone,
    notes,
  }) => {
    const pkg = state.packages.find((p) => p.id === packageId) || state.packages[0];
    const today = '2026-12-01';
    const nextCode = `SWM-${String(state.swimmers.length + 1).padStart(3, '0')}`;
    const newSwimmer = {
      id: nextCode,
      accountId: accountId || 'ACC-104',
      guardianName: guardianName || 'Nadia Sari',
      guardianPhone: guardianPhone || '0812-0000-0104',
      relationId: relationId || 'Keluarga',
      relationEn: relationEn || 'Family',
      name: name.trim(),
      age: Number(age) || 7,
      packageId: pkg.id,
      totalMeetings: pkg.totalMeetings,
      remainingMeetings: pkg.totalMeetings,
      startDate: today,
      expiresAt: addDaysToDate(today, pkg.durationDays),
      coachId: null,
      scheduleDay: scheduleDay || 'Selasa & Kamis',
      scheduleTime: scheduleTime || '16:00 - 17:00',
      poolZone: poolZone || 'Kolam Utama Lintasan 1',
      notes: (notes || '').trim() || 'Peserta baru terdaftar via portal',
      paymentStatus: pkg.monthlyWindow ? 'Lunas Des' : 'Lunas',
    };

    const newTrx = {
      id: `TRX-${300 + state.ledger.length + 1}`,
      date: today,
      type: 'income',
      category: pkg.name,
      description: `Pendaftaran ${newSwimmer.name} (${pkg.totalMeetings}x Pertemuan)`,
      amount: pkg.price,
    };

    setState((prev) => ({
      ...prev,
      swimmers: [newSwimmer, ...prev.swimmers],
      ledger: [newTrx, ...prev.ledger],
    }));

    return newSwimmer;
  };

  const updateSwimmerSchedule = (swimmerId, { scheduleDay, scheduleTime, poolZone }) => {
    // Only Owner or Staff can modify schedules directly
    if (state.currentUser?.role !== 'staf' && state.currentUser?.role !== 'owner') {
      return false;
    }
    setState((prev) => ({
      ...prev,
      swimmers: prev.swimmers.map((s) =>
        s.id === swimmerId
          ? {
              ...s,
              scheduleDay: scheduleDay || s.scheduleDay,
              scheduleTime: scheduleTime || s.scheduleTime,
              poolZone: poolZone || s.poolZone,
            }
          : s
      ),
    }));
    return true;
  };

  const assignCoachToSwimmer = (swimmerId, { coachId, scheduleDay, scheduleTime, poolZone }) => {
    setState((prev) => ({
      ...prev,
      swimmers: prev.swimmers.map((s) =>
        s.id === swimmerId
          ? {
              ...s,
              coachId: coachId || null,
              scheduleDay: scheduleDay || s.scheduleDay,
              scheduleTime: scheduleTime || s.scheduleTime,
              poolZone: poolZone || s.poolZone,
            }
          : s
      ),
    }));
  };

  const recordAttendance = (
    swimmerId,
    { date, time, coachId, recordedBy, notes, sessionNumber, skipQuotaDeduction }
  ) => {
    const target = state.swimmers.find((s) => s.id === swimmerId);
    if (!target) return { ok: false, reason: 'not_found' };

    const consumesQuota = !skipQuotaDeduction;
    if (consumesQuota && target.remainingMeetings <= 0) {
      return { ok: false, reason: 'no_quota' };
    }

    const logEntry = {
      id: `ATT-${500 + state.attendanceLogs.length + 1}`,
      swimmerId,
      sessionNumber: sessionNumber || null,
      date: date || '2026-12-01',
      time: time || target.scheduleTime,
      status: 'Hadir',
      coachId: coachId || target.coachId || 'COACH-01',
      recordedBy: recordedBy || 'Coach',
      notes: (notes || '').trim() || 'Sesi latihan selesai dilaksanakan',
    };

    setState((prev) => ({
      ...prev,
      swimmers: prev.swimmers.map((s) =>
        s.id === swimmerId
          ? {
              ...s,
              meetingLimit: getMeetingProgress(s).limit,
              remainingMeetings: consumesQuota
                ? Math.max(0, s.remainingMeetings - 1)
                : s.remainingMeetings,
            }
          : s
      ),
      attendanceLogs: [logEntry, ...prev.attendanceLogs],
    }));

    return { ok: true, logEntry };
  };

  const adjustSwimmerQuota = (swimmerId, delta) => {
    setState((prev) => ({
      ...prev,
      swimmers: prev.swimmers.map((s) => {
        if (s.id !== swimmerId) return s;
        const remainingMeetings = Math.max(0, Math.min(s.totalMeetings + 10, s.remainingMeetings + delta));
        return {
          ...s,
          meetingLimit: Math.max(getMeetingProgress(s).limit, remainingMeetings),
          remainingMeetings,
        };
      }),
    }));
  };

  const renewSwimmerPackage = (swimmerId, packageId) => {
    const target = state.swimmers.find((s) => s.id === swimmerId);
    const pkg = state.packages.find((p) => p.id === (packageId || target?.packageId));
    if (!target || !pkg) return false;
    const today = '2026-12-01';
    const newExpiry = addDaysToDate(today, pkg.durationDays);

    const newTrx = {
      id: `TRX-${300 + state.ledger.length + 1}`,
      date: today,
      type: 'income',
      category: pkg.name,
      description: `Perpanjangan ${target.name} (${pkg.totalMeetings}x Pertemuan)`,
      amount: pkg.price,
    };

    setState((prev) => ({
      ...prev,
      swimmers: prev.swimmers.map((s) =>
        s.id === swimmerId
          ? {
              ...s,
              packageId: pkg.id,
              totalMeetings: pkg.totalMeetings,
              meetingLimit: s.remainingMeetings + pkg.totalMeetings,
              remainingMeetings: s.remainingMeetings + pkg.totalMeetings,
              expiresAt: newExpiry,
              paymentStatus: pkg.monthlyWindow ? 'Lunas Des' : 'Lunas',
            }
          : s
      ),
      ledger: [newTrx, ...prev.ledger],
    }));
    return true;
  };

  const sendChatMessage = ({ accountId, senderRole, senderName, swimmerName, text }) => {
    const trimmed = String(text || '').trim();
    if (!trimmed) return false;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const msg = {
      id: `MSG-${100 + state.chatMessages.length + 1}`,
      accountId: accountId || 'ACC-104',
      senderRole,
      senderName,
      swimmerName: swimmerName || '',
      timestamp: `2026-12-01 ${hh}:${mm}`,
      text: trimmed,
    };
    setState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages, msg],
    }));
    return true;
  };

  const addLedgerEntry = ({ type, category, description, amount, date }) => {
    const numericAmount = Number(amount);
    if (!description?.trim() || !numericAmount || numericAmount <= 0) return false;
    const entry = {
      id: `TRX-${300 + state.ledger.length + 1}`,
      date: date || '2026-12-01',
      type: type === 'expense' ? 'expense' : 'income',
      category: category || (type === 'expense' ? 'Operasional' : 'Pemasukan Lain'),
      description: description.trim(),
      amount: numericAmount,
    };
    setState((prev) => ({
      ...prev,
      ledger: [entry, ...prev.ledger],
    }));
    return true;
  };

  const updatePackagePrice = (packageId, newPrice) => {
    const val = Number(newPrice);
    if (!val || val < 50000) return false;
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) =>
        p.id === packageId ? { ...p, price: val } : p
      ),
    }));
    return true;
  };

  const saveContactRequests = (updateRequests) => {
    try {
      const updated = updateRequests(readContactRequests());
      window.localStorage.setItem(CONTACT_REQUESTS_KEY, JSON.stringify(updated));
      setContactRequests(updated);
      return true;
    } catch {
      return false;
    }
  };

  const submitContactRequest = ({ name, phone, packageId, message }) => {
    const whatsapp = normalizeWhatsAppNumber(phone);
    if (!name.trim()) return 'name';
    if (!whatsapp) return 'phone';

    const contactRequest = {
      id: crypto.getRandomValues(new Uint32Array(4)).join('-'),
      name: name.trim().slice(0, 80),
      whatsapp,
      packageName: state.packages.find((pkg) => pkg.id === packageId)?.name || '',
      message: message.trim().slice(0, 400),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    return saveContactRequests((requests) => [contactRequest, ...requests]) ? 'saved' : 'storage';
  };

  const updateContactRequestStatus = (requestId, status) => {
    if (!['staf', 'owner'].includes(state.currentUser?.role)) return false;
    if (!CONTACT_REQUEST_STATUSES.some((option) => option.id === status)) return false;

    return saveContactRequests((requests) =>
      requests.map((request) => (request.id === requestId ? { ...request, status } : request))
    );
  };

  const resetDemoData = () => {
    const currentRole = state.currentUser?.role || null;
    const fresh = createInitialState();
    if (currentRole) {
      fresh.currentUser = DEMO_ACCOUNTS.find((a) => a.role === currentRole) || null;
    }
    fresh.language = state.language;
    setState(fresh);
    saveContactRequests(() => []);
  };

  const value = useMemo(
    () => ({
      ...state,
      contactRequests,
      isEn: state.language === 'en',
      setLanguage,
      loginWithCredentials,
      quickLogin,
      logout,
      registerSwimmer,
      updateSwimmerSchedule,
      assignCoachToSwimmer,
      recordAttendance,
      adjustSwimmerQuota,
      renewSwimmerPackage,
      sendChatMessage,
      addLedgerEntry,
      updatePackagePrice,
      submitContactRequest,
      updateContactRequestStatus,
      resetDemoData,
    }),
    [state, contactRequests]
  );

  return <SwimAppContext.Provider value={value}>{children}</SwimAppContext.Provider>;
}

export function useSwimApp() {
  const ctx = useContext(SwimAppContext);
  if (!ctx) {
    throw new Error('useSwimApp must be used inside SwimAppProvider');
  }
  return ctx;
}
