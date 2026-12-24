import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, ArrowDownRight, Sparkles } from 'lucide-react';
import type { BannerTheme, GiftArtworkKey } from '../types/admin';
import {
  GIFT_ROSE_IMG,
  GIFT_LION_IMG,
  GIFT_JET_IMG,
  GIFT_CROWN_IMG,
  BANNER_PK_IMG,
} from '../lib/dataService';

export function NexoLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-[0_0_24px_-4px_rgba(236,72,153,0.65)] shrink-0">
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M7 26V10l10 12V10M20 10l9 16M29 10l-9 16"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="flex items-baseline gap-1 font-display">
            <span className="text-lg font-bold tracking-wide text-white">NEXO</span>
            <span className="text-sm font-semibold bg-gradient-to-r from-pink-400 to-fuchsia-300 bg-clip-text text-transparent">
              Live
            </span>
          </div>
          <p className="text-[11px] text-purple-200/60 mt-0.5 whitespace-nowrap">Admin Console</p>
        </div>
      )}
    </div>
  );
}

export function AvatarBadge({
  name,
  color = '#a855f7',
  size = 'md',
}: {
  name: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const sizeCls =
    size === 'sm' ? 'w-7 h-7 text-[11px]' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-9 h-9 text-xs';

  return (
    <div
      className={`${sizeCls} rounded-full flex items-center justify-center font-semibold text-white shrink-0 border border-white/15`}
      style={{
        background: `linear-gradient(135deg, ${color}, #3b1775)`,
      }}
      aria-hidden="true"
    >
      {initials || 'NL'}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  delta,
  deltaLabel,
  icon,
  tone = 'pink',
}: {
  label: string;
  value: string;
  delta?: string;
  deltaLabel?: string;
  icon: React.ReactNode;
  tone?: 'pink' | 'violet' | 'emerald' | 'gold' | 'rose';
}) {
  const iconBg = {
    pink: 'from-pink-500 to-fuchsia-600 shadow-pink-500/35',
    violet: 'from-violet-500 to-purple-700 shadow-violet-500/35',
    emerald: 'from-emerald-500 to-teal-600 shadow-emerald-500/30',
    gold: 'from-amber-400 to-orange-500 shadow-amber-500/30',
    rose: 'from-rose-500 to-pink-700 shadow-rose-500/35',
  }[tone];

  const isNegative = delta?.startsWith('-');

  return (
    <div className="nexo-card-kpi rounded-2xl p-5 flex flex-col justify-between gap-4 min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${iconBg} shadow-lg flex items-center justify-center text-white shrink-0`}
        >
          {icon}
        </div>
        <span className="text-xs font-medium text-purple-200/70 text-right leading-snug">
          {label}
        </span>
      </div>
      <div>
        <div className="text-2xl xl:text-[28px] font-bold font-display text-white tabular-nums tracking-tight truncate">
          {value}
        </div>
        {delta && (
          <div className="mt-1.5 flex items-center gap-1.5 text-xs whitespace-nowrap">
            <span
              className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${
                isNegative ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {isNegative ? (
                <ArrowDownRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowUpRight className="w-3.5 h-3.5" />
              )}
              {delta}
            </span>
            {deltaLabel && <span className="text-purple-200/55">{deltaLabel}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

export function StatusText({
  label,
  tone,
}: {
  label: string;
  tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}) {
  const cls = {
    success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    danger: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    info: 'bg-violet-500/20 text-violet-200 border-violet-400/30',
    neutral: 'bg-slate-500/15 text-slate-300 border-slate-400/25',
  }[tone];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-medium whitespace-nowrap ${cls}`}
    >
      {label}
    </span>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label || 'Toggle'}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-50 ${
        checked
          ? 'bg-gradient-to-r from-pink-500 to-purple-500 border-pink-400/60'
          : 'bg-white/10 border-white/15'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export function Modal({
  open,
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`w-full ${wide ? 'max-w-2xl' : 'max-w-lg'} nexo-card rounded-2xl shadow-2xl border border-purple-400/25 overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div>
            <h3 className="text-lg font-semibold font-display text-white">{title}</h3>
            {subtitle && <p className="text-xs text-purple-200/65 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/15 text-purple-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function EmptyCollectionState({
  title,
  description,
  primaryLabel,
  onPrimary,
  onSeed,
  seeding,
}: {
  title: string;
  description: string;
  primaryLabel: string;
  onPrimary: () => void;
  onSeed?: () => void;
  seeding?: boolean;
}) {
  return (
    <div className="nexo-card rounded-2xl p-10 text-center">
      <div className="mx-auto w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-violet-500/25 border border-pink-400/30 flex items-center justify-center text-pink-300 mb-4">
        <Sparkles className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="text-sm text-purple-200/65 mt-1 max-w-md mx-auto">{description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onPrimary}
          className="nexo-btn-primary px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap"
        >
          {primaryLabel}
        </button>
        {onSeed && (
          <button
            type="button"
            onClick={onSeed}
            disabled={seeding}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-purple-400/25 text-purple-100 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {seeding ? 'Loading Sample Data…' : 'Load Sample Data'}
          </button>
        )}
      </div>
    </div>
  );
}

export function GiftArtwork({
  name,
  artworkKey,
  imageUrl,
}: {
  name: string;
  artworkKey: GiftArtworkKey;
  imageUrl?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl, artworkKey]);

  const builtInSrc =
    imageUrl ||
    (artworkKey === 'rose'
      ? GIFT_ROSE_IMG
      : artworkKey === 'lion'
      ? GIFT_LION_IMG
      : artworkKey === 'jet'
      ? GIFT_JET_IMG
      : artworkKey === 'crown'
      ? GIFT_CROWN_IMG
      : '');

  if (builtInSrc && !imgFailed) {
    return (
      <img
        src={builtInSrc}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  if (artworkKey === 'diamond') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.35),#14072c_70%)]">
        <svg viewBox="0 0 120 120" className="w-24 h-24 drop-shadow-[0_0_24px_rgba(196,181,253,0.6)]">
          <defs>
            <linearGradient id="ringMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#c4b5fd" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="gemFace" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="45%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="70" r="28" fill="none" stroke="url(#ringMetal)" strokeWidth="10" />
          <polygon points="60,16 78,32 68,46 52,46 42,32" fill="url(#gemFace)" stroke="#ffffff" strokeWidth="1.2" />
          <polyline points="42,32 60,34 78,32" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
        </svg>
      </div>
    );
  }

  if (artworkKey === 'galaxy') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.38),#110626_72%)]">
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-[0_0_26px_rgba(236,72,153,0.5)]">
          <defs>
            <linearGradient id="swirl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <ellipse cx="60" cy="60" rx="46" ry="20" transform="rotate(-24 60 60)" fill="none" stroke="url(#swirl)" strokeWidth="5" opacity="0.85" />
          <ellipse cx="60" cy="60" rx="34" ry="13" transform="rotate(-24 60 60)" fill="none" stroke="#e9d5ff" strokeWidth="3.2" opacity="0.9" />
          <circle cx="60" cy="60" r="11" fill="#fde68a" opacity="0.92" />
          <circle cx="28" cy="36" r="2" fill="#f9a8d4" />
          <circle cx="94" cy="40" r="2.2" fill="#bae6fd" />
          <circle cx="88" cy="84" r="1.8" fill="#ffffff" />
          <circle cx="32" cy="82" r="1.5" fill="#ddd6fe" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.28),#160830_75%)] text-pink-200 p-4 text-center">
      <Sparkles className="w-10 h-10 mb-2 text-pink-300" />
      <span className="text-xs font-medium">{name}</span>
    </div>
  );
}

export function BannerVisual({
  title,
  subtitle,
  ctaLabel,
  theme,
  imageUrl,
}: {
  title: string;
  subtitle: string;
  ctaLabel: string;
  theme: BannerTheme;
  imageUrl?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const src = imageUrl || (theme === 'pk_battle' ? BANNER_PK_IMG : '');
  const gradientBg = {
    events: 'linear-gradient(115deg, #2e1065 0%, #9333ea 45%, #ec4899 100%)',
    pk_battle: 'linear-gradient(115deg, #1e1b4b 0%, #6d28d9 48%, #db2777 100%)',
    rewards: 'linear-gradient(115deg, #4c1d95 0%, #be185d 55%, #f59e0b 100%)',
    challenge: 'linear-gradient(115deg, #0f172a 0%, #3730a3 55%, #7c3aed 100%)',
  }[theme];

  return (
    <div
      className="relative w-full h-40 overflow-hidden rounded-t-xl flex flex-col items-center justify-center text-center px-6"
      style={{ background: gradientBg }}
    >
      {src && !imgFailed && (
        <img
          src={src}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0524]/85 via-[#0f0524]/35 to-[#0f0524]/25" />
      <div className="relative z-10">
        <h4 className="font-display text-2xl font-bold tracking-tight text-white drop-shadow">
          {title}
        </h4>
        <p className="text-[11px] font-medium tracking-wider text-purple-100/90 mt-1">
          {subtitle}
        </p>
        <span className="mt-3 inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/30 text-xs font-semibold text-white backdrop-blur-sm">
          {ctaLabel}
        </span>
      </div>
    </div>
  );
}
