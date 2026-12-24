import React, { useState } from 'react';
import {
  Coins,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  Check,
  Crown,
} from 'lucide-react';
import type { CoinPackageRecord, PackageTier } from '../types/admin';
import { EmptyCollectionState, KpiCard, Modal, ToggleSwitch } from '../components/SharedUI';
import { PKG_COINS_IMG } from '../lib/dataService';

interface CoinPackagesViewProps {
  packages: CoinPackageRecord[];
  onCreatePackage: (payload: Omit<CoinPackageRecord, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdatePackage: (id: string, patch: Partial<CoinPackageRecord>) => Promise<void>;
  onDeletePackage: (id: string) => Promise<void>;
}

export function CoinPackagesView({
  packages,
  onCreatePackage,
  onUpdatePackage,
  onDeletePackage,
}: CoinPackagesViewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CoinPackageRecord | null>(null);

  const [tier, setTier] = useState<PackageTier>('popular');
  const [badgeLabel, setBadgeLabel] = useState('POPULAR');
  const [coins, setCoins] = useState(550);
  const [isUnlimited, setIsUnlimited] = useState(false);
  const [priceUsd, setPriceUsd] = useState(5);
  const [comparePriceUsd, setComparePriceUsd] = useState(6.99);
  const [bonusPct, setBonusPct] = useState(10);
  const [featuresText, setFeaturesText] = useState('Instant delivery\n+10% bonus coins');
  const [saving, setSaving] = useState(false);

  const activeCount = packages.filter((p) => p.active).length;
  const totalSales = packages.reduce((sum, p) => sum + (Number(p.salesCount) || 0), 0);
  const totalRevenue = packages.reduce(
    (sum, p) => sum + (Number(p.salesCount) || 0) * (Number(p.priceUsd) || 0),
    0
  );

  const openCreate = () => {
    setEditing(null);
    setTier('popular');
    setBadgeLabel('SPECIAL');
    setCoins(1000);
    setIsUnlimited(false);
    setPriceUsd(9.99);
    setComparePriceUsd(12.99);
    setBonusPct(15);
    setFeaturesText('Instant delivery\n+15% bonus coins');
    setModalOpen(true);
  };

  const openEdit = (pkg: CoinPackageRecord) => {
    setEditing(pkg);
    setTier(pkg.tier);
    setBadgeLabel(pkg.badgeLabel);
    setCoins(pkg.coins);
    setIsUnlimited(pkg.isUnlimited);
    setPriceUsd(pkg.priceUsd);
    setComparePriceUsd(pkg.comparePriceUsd);
    setBonusPct(pkg.bonusPct);
    setFeaturesText(pkg.features.join('\n'));
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const features = featuresText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 6);
      const payload = {
        tier,
        badgeLabel: (badgeLabel.trim() || tier.toUpperCase()).slice(0, 24),
        coins: Math.max(0, Number(coins) || 0),
        isUnlimited,
        priceUsd: Math.max(0.01, Number(priceUsd) || 1),
        comparePriceUsd: Math.max(0, Number(comparePriceUsd) || 0),
        bonusPct: Math.max(0, Math.min(500, Number(bonusPct) || 0)),
        features: features.length > 0 ? features : ['Instant delivery'],
        salesCount: editing ? editing.salesCount : 0,
        active: editing ? editing.active : true,
      };
      if (editing) {
        await onUpdatePackage(editing.id, payload);
      } else {
        await onCreatePackage(payload);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const ordered = [...packages].sort((a, b) => a.priceUsd - b.priceUsd);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Packages" value={packages.length.toLocaleString()} tone="violet" icon={<Coins className="w-5 h-5" />} />
        <KpiCard label="Active Packages" value={activeCount.toLocaleString()} tone="pink" icon={<ShoppingBag className="w-5 h-5" />} />
        <KpiCard label="Total Sales" value={totalSales.toLocaleString()} tone="gold" icon={<TrendingUp className="w-5 h-5" />} />
        <KpiCard label="Est. Revenue" value={`$${totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`} tone="emerald" icon={<DollarSign className="w-5 h-5" />} />
      </div>

      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={openCreate}
          className="h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Package
        </button>
      </div>

      {packages.length === 0 ? (
        <EmptyCollectionState
          title="No coin packages configured"
          description="Create your first coin bundle — active packages sync live to your app."
          primaryLabel="Add Package"
          onPrimary={openCreate}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {ordered.map((pkg) => {
            const isVip = pkg.tier === 'vip';
            const isPopular = pkg.tier === 'popular';
            return (
              <article
                key={pkg.id}
                className={`rounded-2xl overflow-hidden flex flex-col border transition-transform hover:-translate-y-0.5 ${
                  isVip
                    ? 'bg-gradient-to-b from-[#30124d] to-[#16072d] border-amber-400/60 shadow-[0_0_32px_-8px_rgba(245,185,66,0.35)]'
                    : isPopular
                    ? 'bg-gradient-to-b from-[#280f4c] to-[#16082e] border-pink-400/55'
                    : 'nexo-card'
                }`}
              >
                <div className="p-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${
                      isVip
                        ? 'bg-amber-400/20 text-amber-200 border border-amber-400/45'
                        : isPopular
                        ? 'bg-pink-500/25 text-pink-200 border border-pink-400/45'
                        : 'bg-white/10 text-purple-200 border border-white/15'
                    }`}
                  >
                    {isVip && <Crown className="w-3 h-3" />}
                    {pkg.badgeLabel}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(pkg)}
                      aria-label={`Edit ${pkg.badgeLabel}`}
                      className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 text-purple-200 flex items-center justify-center cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void onDeletePackage(pkg.id)}
                      aria-label={`Delete ${pkg.badgeLabel}`}
                      className="w-7 h-7 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Package Coin Stack Artwork */}
                <div className="px-4">
                  <div className="relative h-32 rounded-xl overflow-hidden border border-white/10 bg-[#120628]">
                    <img
                      src={PKG_COINS_IMG}
                      alt={`${pkg.badgeLabel} coins`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {isVip && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0734]/80 via-transparent to-amber-500/15 flex items-end justify-center pb-2">
                        <span className="text-xs font-bold tracking-widest text-amber-200 uppercase drop-shadow">
                          VIP Exclusive
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold font-display text-white tabular-nums">
                        {pkg.isUnlimited ? 'Unlimited' : pkg.coins.toLocaleString()}
                      </span>
                      <span className="text-xs text-purple-200/70">Coins</span>
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-2 flex-wrap">
                      <span className={`text-xl font-bold font-mono tabular-nums ${isVip ? 'text-amber-300' : 'text-white'}`}>
                        ${pkg.priceUsd.toFixed(2)}
                      </span>
                      {pkg.comparePriceUsd > pkg.priceUsd && (
                        <span className="text-xs font-mono text-purple-200/45 line-through tabular-nums">
                          ${pkg.comparePriceUsd.toFixed(2)}
                        </span>
                      )}
                      {pkg.bonusPct > 0 && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-200 border border-pink-400/30">
                          +{pkg.bonusPct}% Bonus
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-purple-100/80">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-3 border-t border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className={pkg.active ? 'text-emerald-400 font-medium' : 'text-purple-200/45'}>
                        {pkg.active ? 'Active' : 'Disabled'}
                      </span>
                      <ToggleSwitch
                        checked={pkg.active}
                        onChange={(next) => void onUpdatePackage(pkg.id, { active: next })}
                        label={`Toggle ${pkg.badgeLabel}`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => openEdit(pkg)}
                      className={`w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                        isVip
                          ? 'nexo-btn-primary'
                          : 'bg-white/[0.07] hover:bg-white/12 border border-purple-400/25 text-white'
                      }`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit Package
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Edit Coin Package' : 'Add Coin Package'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Tier</label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value as PackageTier)}
                className="w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:outline-none"
              >
                <option value="starter">Starter</option>
                <option value="popular">Popular</option>
                <option value="best_value">Best Value</option>
                <option value="vip">VIP Exclusive</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Badge Label</label>
              <input
                required
                value={badgeLabel}
                onChange={(e) => setBadgeLabel(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Coins</label>
              <input
                type="number"
                min={0}
                value={coins}
                onChange={(e) => setCoins(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Price ($)</label>
              <input
                type="number"
                step="0.01"
                min={0.01}
                value={priceUsd}
                onChange={(e) => setPriceUsd(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Bonus (%)</label>
              <input
                type="number"
                min={0}
                max={500}
                value={bonusPct}
                onChange={(e) => setBonusPct(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
          </div>
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-purple-100">
            <span>Mark as Unlimited Coins (VIP)</span>
            <ToggleSwitch checked={isUnlimited} onChange={setIsUnlimited} />
          </div>
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Features (one per line, max 6)</label>
            <textarea
              rows={3}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-xs text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">
              {saving ? 'Saving…' : 'Save Package'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
