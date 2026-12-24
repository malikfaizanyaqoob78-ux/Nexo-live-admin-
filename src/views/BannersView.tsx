import React, { useMemo, useState } from 'react';
import {
  Image as ImageIcon,
  CheckCircle2,
  Eye,
  MousePointerClick,
  Plus,
  UploadCloud,
  Pencil,
  Trash2,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import type { BannerRecord, BannerTheme } from '../types/admin';
import {
  BannerVisual,
  EmptyCollectionState,
  KpiCard,
  Modal,
  ToggleSwitch,
} from '../components/SharedUI';

interface BannersViewProps {
  banners: BannerRecord[];
  globalSearch: string;
  onCreateBanner: (payload: Omit<BannerRecord, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdateBanner: (id: string, patch: Partial<BannerRecord>) => Promise<void>;
  onDeleteBanner: (id: string) => Promise<void>;
}

export function BannersView({
  banners,
  globalSearch,
  onCreateBanner,
  onUpdateBanner,
  onDeleteBanner,
}: BannersViewProps) {
  const [tab, setTab] = useState<'all' | 'active' | 'inactive'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [previewBanner, setPreviewBanner] = useState<BannerRecord | null>(null);
  const [editing, setEditing] = useState<BannerRecord | null>(null);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('LIVE · JOIN · WIN REWARDS');
  const [ctaLabel, setCtaLabel] = useState('Explore Now');
  const [placement, setPlacement] = useState('Home Page · Top Banner');
  const [position, setPosition] = useState('Top Banner');
  const [theme, setTheme] = useState<BannerTheme>('pk_battle');
  const [saving, setSaving] = useState(false);

  const activeCount = banners.filter((b) => b.active).length;
  const totalImpressions = banners.reduce((sum, b) => sum + (Number(b.impressions) || 0), 0);
  const totalClicks = banners.reduce((sum, b) => sum + (Number(b.clicks) || 0), 0);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return banners.filter((b) => {
      if (tab === 'active' && !b.active) return false;
      if (tab === 'inactive' && b.active) return false;
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.placement.toLowerCase().includes(q);
    });
  }, [banners, tab, globalSearch]);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setSubtitle('LIVE · JOIN · WIN REWARDS');
    setCtaLabel('Explore Now');
    setPlacement('Home Page · Top Banner');
    setPosition('Top Banner');
    setTheme('pk_battle');
    setModalOpen(true);
  };

  const openEdit = (b: BannerRecord) => {
    setEditing(b);
    setTitle(b.title);
    setSubtitle(b.subtitle);
    setCtaLabel(b.ctaLabel);
    setPlacement(b.placement);
    setPosition(b.position);
    setTheme(b.theme);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const payload = {
        title: title.trim().slice(0, 60),
        subtitle: subtitle.trim().slice(0, 80),
        ctaLabel: (ctaLabel.trim() || 'View').slice(0, 24),
        placement: placement.trim().slice(0, 60),
        position: position.trim().slice(0, 40),
        impressions: editing ? editing.impressions : 0,
        clicks: editing ? editing.clicks : 0,
        active: editing ? editing.active : true,
        theme,
        imageUrl: '',
      };
      if (editing) {
        await onUpdateBanner(editing.id, payload);
      } else {
        await onCreateBanner(payload);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Banners" value={banners.length.toLocaleString()} tone="pink" icon={<ImageIcon className="w-5 h-5" />} />
        <KpiCard label="Active Banners" value={activeCount.toLocaleString()} tone="emerald" icon={<CheckCircle2 className="w-5 h-5" />} />
        <KpiCard label="Total Impressions" value={totalImpressions >= 1000 ? `${(totalImpressions / 1000).toFixed(1)}K` : String(totalImpressions)} tone="violet" icon={<Eye className="w-5 h-5" />} />
        <KpiCard label="Total Clicks" value={totalClicks >= 1000 ? `${(totalClicks / 1000).toFixed(1)}K` : String(totalClicks)} tone="gold" icon={<MousePointerClick className="w-5 h-5" />} />
      </div>

      {/* Upload Dropzone + Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <button
          type="button"
          onClick={openCreate}
          className="lg:col-span-8 rounded-2xl border-2 border-dashed border-pink-400/35 bg-purple-950/35 hover:bg-purple-900/30 transition-colors p-8 flex flex-col items-center justify-center text-center cursor-pointer"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/30 mb-3">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="text-base font-semibold text-white">
            Create a new promotional <span className="text-pink-400">banner</span>
          </p>
          <p className="text-xs text-purple-200/65 mt-1">
            Click to configure banner copy, theme, placement, and CTA
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white/10 border border-purple-400/25 text-xs font-medium text-white">
            <Plus className="w-3.5 h-3.5" />
            Add New Banner
          </span>
        </button>

        <div className="lg:col-span-4 nexo-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="w-4 h-4 text-pink-400" />
            Banner Guidelines
          </div>
          <ul className="space-y-2.5 text-xs text-purple-200/75">
            <li>
              <span className="font-semibold text-white">Recommended Size:</span> 1200 × 420 px (Desktop), 1080 × 380 px (Mobile)
            </li>
            <li>
              <span className="font-semibold text-white">Safe Zone:</span> Keep key headlines centered within 80% width
            </li>
            <li>
              <span className="font-semibold text-white">Format:</span> JPG, PNG, WEBP up to 5MB
            </li>
            <li>
              <span className="font-semibold text-white">Display Positions:</span> Home Page, Live Page, Events
            </li>
          </ul>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20">
          {([
            ['all', `All Banners (${banners.length})`],
            ['active', `Active (${activeCount})`],
            ['inactive', `Inactive (${banners.length - activeCount})`],
          ] as Array<['all' | 'active' | 'inactive', string]>).map(([id, label]) => (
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

        <button
          type="button"
          onClick={openCreate}
          className="h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          Add New Banner
        </button>
      </div>

      {banners.length === 0 ? (
        <EmptyCollectionState
          title="No banners configured"
          description="Create a promotional banner — active banners sync live to your app."
          primaryLabel="Create Banner"
          onPrimary={openCreate}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((banner) => (
            <article key={banner.id} className="nexo-card rounded-2xl overflow-hidden flex flex-col">
              <div className="relative">
                <BannerVisual
                  title={banner.title}
                  subtitle={banner.subtitle}
                  ctaLabel={banner.ctaLabel}
                  theme={banner.theme}
                  imageUrl={banner.imageUrl}
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-black/55 border border-white/20 text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                  {banner.active ? 'ACTIVE' : 'INACTIVE'}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/55 border border-white/15 text-[10px] font-mono text-purple-100 backdrop-blur-sm">
                  1200 × 420
                </span>
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white truncate">{banner.title}</h3>
                    <p className="text-xs text-purple-200/60 mt-0.5">
                      {banner.placement} · {(banner.impressions / 1000).toFixed(1)}K views ·{' '}
                      {(banner.clicks / 1000).toFixed(1)}K clicks
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ToggleSwitch
                      checked={banner.active}
                      onChange={(next) => void onUpdateBanner(banner.id, { active: next })}
                      label={`Toggle ${banner.title}`}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setPreviewBanner(banner)}
                    className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(banner)}
                    className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void onDeleteBanner(banner.id)}
                    className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-xs font-medium text-rose-200 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      <Modal open={Boolean(previewBanner)} title={previewBanner?.title || 'Preview'} subtitle={previewBanner?.placement} onClose={() => setPreviewBanner(null)} wide>
        {previewBanner && (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-purple-400/30">
              <BannerVisual
                title={previewBanner.title}
                subtitle={previewBanner.subtitle}
                ctaLabel={previewBanner.ctaLabel}
                theme={previewBanner.theme}
                imageUrl={previewBanner.imageUrl}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-purple-200/75">
              <span>Impressions: <strong className="text-white font-mono">{previewBanner.impressions.toLocaleString()}</strong></span>
              <span>Clicks: <strong className="text-white font-mono">{previewBanner.clicks.toLocaleString()}</strong></span>
              <span>CTR: <strong className="text-emerald-300 font-mono">{previewBanner.impressions ? ((previewBanner.clicks / previewBanner.impressions) * 100).toFixed(2) : '0.00'}%</strong></span>
            </div>
          </div>
        )}
      </Modal>

      {/* Add / Edit Modal */}
      <Modal open={modalOpen} title={editing ? 'Edit Banner' : 'Create Banner'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Headline Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. PK Battle Finals"
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Subtitle</label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">CTA Button Label</label>
              <input
                required
                value={ctaLabel}
                onChange={(e) => setCtaLabel(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Theme Style</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as BannerTheme)}
                className="w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:outline-none"
              >
                <option value="pk_battle">PK Battle Arena</option>
                <option value="events">Popular Events</option>
                <option value="rewards">Live Rewards</option>
                <option value="challenge">Host Challenge</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Placement</label>
            <input
              required
              value={placement}
              onChange={(e) => setPlacement(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">
              {saving ? 'Saving…' : 'Save Banner'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
