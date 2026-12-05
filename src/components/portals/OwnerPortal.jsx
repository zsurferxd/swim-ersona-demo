import React, { useState } from 'react';
import {
  BarChart3,
  Calendar,
  ClipboardList,
  Inbox,
  MessageSquare,
  Plus,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSwimApp } from '../../context/SwimAppContext';
import { useAppHistory } from '../../hooks/useAppHistory';
import { formatRupiah, getSwimmerStatus } from '../../data/swimSchoolData';
import PortalShell from '../PortalShell';
import { StaffWorkspace } from './StaffPortal';
import ContactRequestsPanel from './ContactRequestsPanel';

export default function OwnerPortal({ onBackHome }) {
  const {
    isEn,
    packages,
    swimmers,
    coaches,
    attendanceLogs,
    ledger,
    chatMessages,
    contactRequests,
    addLedgerEntry,
    updatePackagePrice,
  } = useSwimApp();

  const { searchParams, setDashboardParams } = useAppHistory();
  const tabParam = searchParams.get('tab');
  const activeTab = ['dashboard', 'members', 'schedule', 'coaches', 'attendance', 'chat', 'requests'].includes(
    tabParam
  )
    ? tabParam
    : 'dashboard';

  const handleSelectTab = (tabId) => {
    setDashboardParams({
      tab: tabId === 'dashboard' ? null : tabId,
      swimmer: null,
      coach: null,
      range: null,
      date: null,
    });
  };

  const [trxType, setTrxType] = useState('expense');
  const [trxCategory, setTrxCategory] = useState('Perawatan Kolam');
  const [trxDesc, setTrxDesc] = useState('');
  const [trxAmount, setTrxAmount] = useState('');
  const [trxFeedback, setTrxFeedback] = useState('');

  const [editingPkgId, setEditingPkgId] = useState(null);
  const [editingPrice, setEditingPrice] = useState('');

  const totalIncome = ledger
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = ledger
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const netBalance = totalIncome - totalExpense;

  const activeSwimmersCount = swimmers.filter((s) => getSwimmerStatus(s) !== 'Expired').length;
  const attentionCount = swimmers.filter(
    (s) => !s.coachId || getSwimmerStatus(s) !== 'Aktif'
  ).length;

  const revenueByPackage = packages.map((pkg) => {
    const sum = ledger
      .filter((t) => t.type === 'income' && t.category === pkg.name)
      .reduce((acc, t) => acc + t.amount, 0);
    return { name: pkg.name, amount: sum };
  });
  const maxPkgRevenue = Math.max(1, ...revenueByPackage.map((r) => r.amount));

  const handleSaveLedger = (e) => {
    e.preventDefault();
    const ok = addLedgerEntry({
      type: trxType,
      category: trxCategory,
      description: trxDesc,
      amount: trxAmount,
      date: '2026-12-01',
    });
    if (!ok) {
      setTrxFeedback(isEn ? 'Enter description and amount.' : 'Isi keterangan dan nominal.');
      return;
    }
    setTrxDesc('');
    setTrxAmount('');
    setTrxFeedback(isEn ? 'Saved.' : 'Tersimpan.');
    setTimeout(() => setTrxFeedback(''), 2400);
  };

  const handleSavePrice = (pkgId) => {
    const ok = updatePackagePrice(pkgId, editingPrice);
    if (ok) {
      setEditingPkgId(null);
      setEditingPrice('');
    }
  };

  const navItems = [
    {
      id: 'dashboard',
      label: isEn ? 'Owner Dashboard' : 'Dashboard Owner',
      shortLabel: 'Dashboard',
      icon: BarChart3,
    },
    {
      id: 'members',
      label: isEn ? 'Active Members' : 'Member Aktif',
      shortLabel: 'Member',
      icon: Users,
      badge: attentionCount,
    },
    {
      id: 'schedule',
      label: isEn ? 'Schedule' : 'Jadwal',
      shortLabel: isEn ? 'Schedule' : 'Jadwal',
      icon: Calendar,
    },
    {
      id: 'coaches',
      label: 'Coach',
      shortLabel: 'Coach',
      icon: UserCheck,
    },
    {
      id: 'attendance',
      label: isEn ? 'Check-In Logs' : 'Absensi',
      shortLabel: 'Absen',
      icon: ClipboardList,
    },
    {
      id: 'chat',
      label: isEn ? 'Member Chats' : 'Chat Member',
      shortLabel: 'Chat',
      icon: MessageSquare,
      badge: chatMessages.length,
    },
    {
      id: 'requests',
      label: isEn ? 'Contact Requests' : 'Calon Member',
      shortLabel: isEn ? 'Leads' : 'Minat',
      icon: Inbox,
      badge: contactRequests.filter((request) => request.status === 'new').length,
    },
  ];

  const titles = {
    dashboard: isEn ? 'Owner Dashboard' : 'Dashboard Owner',
    members: isEn ? 'Active Members' : 'Member Aktif',
    schedule: isEn ? 'Active Schedule' : 'Jadwal Aktif',
    coaches: isEn ? 'Coach & Activity' : 'Coach & Aktivitas',
    attendance: isEn ? 'Attendance' : 'Absensi',
    chat: isEn ? 'Member Chats' : 'Chat Member',
    requests: isEn ? 'Contact Requests' : 'Permintaan Calon Member',
  };

  return (
    <PortalShell
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      pageTitle={titles[activeTab]}
      onBackHome={onBackHome}
    >
      {activeTab === 'dashboard' ? (
        <div className="space-y-5">
          {/* KPI CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <p className="text-xs font-semibold text-[#52525B]">
                {isEn ? 'Gross Revenue' : 'Total Omzet'}
              </p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
                {formatRupiah(totalIncome)}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <p className="text-xs font-semibold text-[#52525B]">
                {isEn ? 'Net Balance' : 'Saldo Bersih'}
              </p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#047857] tabular-nums">
                {formatRupiah(netBalance)}
              </p>
              <p className="mt-1 font-mono text-xs text-[#B91C1C] tabular-nums">
                -{formatRupiah(totalExpense)}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <p className="text-xs font-semibold text-[#52525B]">
                {isEn ? 'Active Swimmers' : 'Peserta Aktif'}
              </p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
                {activeSwimmersCount}{' '}
                <span className="text-sm text-[#52525B]">/ {swimmers.length}</span>
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <p className="text-xs font-semibold text-[#52525B]">
                {isEn ? 'Logged Sessions' : 'Pertemuan Dicatat'}
              </p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#09090B] tabular-nums">
                {attendanceLogs.length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7">
              <h2 className="font-display text-lg font-semibold text-[#09090B]">
                {isEn ? 'Revenue by Package' : 'Pendapatan per Program'}
              </h2>
              <div className="mt-4 space-y-3">
                {revenueByPackage.map((item) => {
                  const pct = Math.round((item.amount / maxPkgRevenue) * 100);
                  return (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[#09090B]">{item.name}</span>
                        <span className="font-mono font-semibold text-[#09090B] tabular-nums">
                          {formatRupiah(item.amount)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F4F4F5]">
                        <div
                          className="h-full rounded-full bg-[#0F766E] transition-all"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <form
              onSubmit={handleSaveLedger}
              className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-semibold text-[#09090B]">
                {isEn ? 'Cash Entry' : 'Pencatatan Kas'}
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTrxType('expense');
                    setTrxCategory('Perawatan Kolam');
                  }}
                  className={`min-h-[44px] rounded-lg text-sm font-semibold ${
                    trxType === 'expense'
                      ? 'bg-[#121512] text-white'
                      : 'border border-zinc-300 bg-white text-[#09090B]'
                  }`}
                >
                  {isEn ? 'Expense' : 'Pengeluaran'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTrxType('income');
                    setTrxCategory('Pemasukan Lain');
                  }}
                  className={`min-h-[44px] rounded-lg text-sm font-semibold ${
                    trxType === 'income'
                      ? 'bg-[#121512] text-white'
                      : 'border border-zinc-300 bg-white text-[#09090B]'
                  }`}
                >
                  {isEn ? 'Income' : 'Pemasukan'}
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label htmlFor="trx-desc" className="block text-xs font-semibold text-[#09090B]">
                    {isEn ? 'Description' : 'Keterangan'}
                  </label>
                  <input
                    id="trx-desc"
                    type="text"
                    value={trxDesc}
                    onChange={(e) => setTrxDesc(e.target.value)}
                    placeholder={isEn ? 'Example: Chlorine refill' : 'Contoh: Beli kaporit'}
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-[#09090B]"
                  />
                </div>
                <div>
                  <label htmlFor="trx-amount" className="block text-xs font-semibold text-[#09090B]">
                    {isEn ? 'Amount (Rp)' : 'Nominal (Rp)'}
                  </label>
                  <input
                    id="trx-amount"
                    type="number"
                    min="1000"
                    value={trxAmount}
                    onChange={(e) => setTrxAmount(e.target.value)}
                    placeholder="250000"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm text-[#09090B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 text-sm font-semibold text-white hover:bg-[#115E59]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? 'Save' : 'Simpan'}</span>
              </button>

              {trxFeedback && (
                <p role="status" className="mt-2 text-center text-xs font-semibold text-[#047857]">
                  {trxFeedback}
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-6">
              <h2 className="font-display text-lg font-semibold text-[#09090B]">
                {isEn ? 'Package Rates' : 'Atur Harga Paket'}
              </h2>

              <div className="mt-3 divide-y divide-zinc-200">
                {packages.map((pkg) => {
                  const editing = editingPkgId === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#09090B]">{pkg.name}</p>
                        <p className="text-xs text-[#52525B]">{pkg.totalMeetings}x</p>
                      </div>

                      {editing ? (
                        <div className="flex items-center gap-2">
                          <label htmlFor={`edit-price-${pkg.id}`} className="sr-only">
                            {pkg.name}
                          </label>
                          <input
                            id={`edit-price-${pkg.id}`}
                            type="number"
                            value={editingPrice}
                            onChange={(e) => setEditingPrice(e.target.value)}
                            className="min-h-[40px] w-32 rounded-lg border border-zinc-300 px-2.5 font-mono text-sm text-[#09090B]"
                          />
                          <button
                            type="button"
                            onClick={() => handleSavePrice(pkg.id)}
                            className="min-h-[40px] rounded-lg bg-[#0F766E] px-3 text-xs font-semibold text-white"
                          >
                            {isEn ? 'Save' : 'Simpan'}
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-semibold text-[#09090B] tabular-nums">
                            {formatRupiah(pkg.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPkgId(pkg.id);
                              setEditingPrice(String(pkg.price));
                            }}
                            className="min-h-[40px] rounded-lg border border-zinc-300 px-3 text-xs font-semibold text-[#09090B] hover:bg-[#F4F4F5]"
                          >
                            {isEn ? 'Edit' : 'Ubah'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-6">
              <h2 className="font-display text-lg font-semibold text-[#09090B]">
                {isEn ? 'Coaches & Latest Ledger' : 'Beban Coach & Kas Terbaru'}
              </h2>
              <div className="mt-3 divide-y divide-zinc-200">
                {coaches.map((c) => {
                  const count = swimmers.filter((s) => s.coachId === c.id).length;
                  const done = attendanceLogs.filter((l) => l.coachId === c.id).length;
                  return (
                    <div key={c.id} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="font-semibold text-[#09090B]">{c.name}</span>
                      <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                        {count} {isEn ? 'swimmers' : 'murid'} · {done} {isEn ? 'logs' : 'sesi'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 max-h-52 divide-y divide-zinc-200 overflow-y-auto border-t border-zinc-200 pt-2">
                {ledger.slice(0, 6).map((trx) => (
                  <div key={trx.id} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                    <div>
                      <p className="font-medium text-[#09090B]">{trx.description}</p>
                      <p className="font-mono text-[#52525B]">{trx.date}</p>
                    </div>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        trx.type === 'income' ? 'text-[#047857]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {trx.type === 'income' ? '+' : '-'}
                      {formatRupiah(trx.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      ) : activeTab === 'requests' ? (
        <ContactRequestsPanel />
      ) : (
        <StaffWorkspace activeView={activeTab} />
      )}
    </PortalShell>
  );
}
