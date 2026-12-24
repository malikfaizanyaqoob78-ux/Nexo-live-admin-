import React, { useMemo, useState } from 'react';
import {
  Users,
  BadgeCheck,
  Coins,
  Ban,
  Plus,
  Download,
  Star,
  CheckCircle2,
} from 'lucide-react';
import type { CoinSellerRecord, SellerStatus } from '../types/admin';
import { AvatarBadge, EmptyCollectionState, KpiCard, Modal, StatusText } from '../components/SharedUI';
import { exportToCsv } from '../lib/dataService';

interface CoinSellersViewProps {
  sellers: CoinSellerRecord[];
  globalSearch: string;
  onCreateSeller: (payload: Omit<CoinSellerRecord, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdateSeller: (id: string, patch: Partial<CoinSellerRecord>) => Promise<void>;
  onAddSellerCoins: (seller: CoinSellerRecord) => void;
}

export function CoinSellersView({
  sellers,
  globalSearch,
  onCreateSeller,
  onUpdateSeller,
  onAddSellerCoins,
}: CoinSellersViewProps) {
  const [tab, setTab] = useState<'all' | SellerStatus | 'top'>('all');
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [coinsBalance, setCoinsBalance] = useState(0);
  const [saving, setSaving] = useState(false);

  const activeCount = sellers.filter((s) => s.status === 'active').length;
  const bannedCount = sellers.filter((s) => s.status === 'banned').length;
  const soldTodayTotal = sellers.reduce((sum, s) => sum + (Number(s.soldToday) || 0), 0);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return sellers.filter((s) => {
      if (tab === 'top' && s.rating < 4.8) return false;
      if (tab !== 'all' && tab !== 'top' && s.status !== tab) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.sellerCode.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q)
      );
    });
  }, [sellers, tab, globalSearch]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const flagMap: Record<string, string> = {
        Pakistan: 'PK',
        Spain: 'ES',
        'United Kingdom': 'GB',
        UAE: 'AE',
        'South Korea': 'KR',
        'United States': 'US',
        Brazil: 'BR',
      };
      await onCreateSeller({
        name: name.trim().slice(0, 60),
        sellerCode: `CS-${Math.floor(10300 + Math.random() * 89000)}`,
        country,
        countryFlag: flagMap[country] || 'GL',
        coinsBalance: Math.max(0, Number(coinsBalance) || 0),
        soldToday: 0,
        soldDelta: 0,
        rating: 0,
        reviewsCount: 0,
        verified: true,
        status: 'active',
        avatarColor: '#10b981',
      });
      setName('');
      setShowAdd(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Sellers" value={sellers.length.toLocaleString()} tone="pink" icon={<Users className="w-5 h-5" />} />
        <KpiCard label="Active Sellers" value={activeCount.toLocaleString()} tone="violet" icon={<BadgeCheck className="w-5 h-5" />} />
        <KpiCard label="Coins Sold Today" value={soldTodayTotal.toLocaleString()} tone="gold" icon={<Coins className="w-5 h-5" />} />
        <KpiCard label="Banned Sellers" value={bannedCount.toLocaleString()} tone="rose" icon={<Ban className="w-5 h-5" />} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20">
          {([
            ['all', 'All Sellers'],
            ['active', 'Active'],
            ['top', 'Top Rated'],
            ['pending', 'Pending'],
            ['banned', 'Banned'],
          ] as Array<['all' | SellerStatus | 'top', string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                tab === id ? 'nexo-btn-primary text-white' : 'text-purple-200/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              exportToCsv(
                'nexo-coin-sellers.csv',
                ['Seller', 'ID', 'Country', 'Balance', 'Sold Today', 'Rating', 'Status'],
                filtered.map((s) => [s.name, s.sellerCode, s.country, s.coinsBalance, s.soldToday, s.rating, s.status])
              )
            }
            className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Add New Seller
          </button>
        </div>
      </div>

      {sellers.length === 0 ? (
        <EmptyCollectionState
          title="No coin sellers registered"
          description="Add your first authorized coin reseller directly in Firestore."
          primaryLabel="Add Seller"
          onPrimary={() => setShowAdd(true)}
        />
      ) : (
        <div className="nexo-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]">
                  <th className="py-3.5 px-5">Seller</th>
                  <th className="py-3.5 px-3">Country</th>
                  <th className="py-3.5 px-3">Coins Balance</th>
                  <th className="py-3.5 px-3">Sold Today</th>
                  <th className="py-3.5 px-3">Rating</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3 min-w-[160px]">
                        <AvatarBadge name={s.name} color={s.avatarColor} size="sm" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-medium text-white truncate">{s.name}</p>
                            {s.verified && <BadgeCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                          </div>
                          <p className="text-[11px] font-mono text-purple-200/55">ID: {s.sellerCode}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-purple-100 whitespace-nowrap">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 mr-1.5">
                        {s.countryFlag}
                      </span>
                      {s.country}
                    </td>
                    <td className="py-3 px-3 font-mono font-semibold text-amber-300 tabular-nums whitespace-nowrap">
                      {s.coinsBalance.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-mono text-white tabular-nums">{s.soldToday.toLocaleString()}</div>
                      <div className={`text-[11px] tabular-nums ${s.soldDelta < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {s.soldDelta >= 0 ? `+${s.soldDelta}%` : `${s.soldDelta}%`}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-amber-300 font-semibold tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {s.rating.toFixed(1)}
                      </span>
                      <span className="text-purple-200/50 ml-1">({s.reviewsCount})</span>
                    </td>
                    <td className="py-3 px-3">
                      <StatusText
                        label={s.status === 'active' ? 'Active' : s.status === 'pending' ? 'Pending' : 'Banned'}
                        tone={s.status === 'active' ? 'success' : s.status === 'pending' ? 'warning' : 'danger'}
                      />
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onAddSellerCoins(s)}
                          className="nexo-btn-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-3 h-3" />
                          Add Coins
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void onUpdateSeller(s.id, {
                              status: s.status === 'banned' ? 'active' : 'banned',
                            })
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap ${
                            s.status === 'banned'
                              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200'
                              : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/35 text-rose-200'
                          }`}
                        >
                          {s.status === 'banned' ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Unban
                            </>
                          ) : (
                            <>
                              <Ban className="w-3.5 h-3.5" />
                              Ban
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={showAdd} title="Add Coin Seller" onClose={() => setShowAdd(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Seller Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arham Khan"
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:outline-none"
              >
                {['Pakistan', 'Spain', 'United Kingdom', 'UAE', 'South Korea', 'United States', 'Brazil'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Starting Coins</label>
              <input
                type="number"
                min={0}
                value={coinsBalance}
                onChange={(e) => setCoinsBalance(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">
              {saving ? 'Saving…' : 'Add Seller'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
