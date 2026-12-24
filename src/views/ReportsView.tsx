import React, { useMemo, useState } from 'react';
import {
  Flag,
  Clock,
  ShieldBan,
  CheckCircle2,
  Download,
  Ban,
  X,
  Eye,
} from 'lucide-react';
import type { ReportRecord, ReportStatus } from '../types/admin';
import { AvatarBadge, KpiCard, StatusText } from '../components/SharedUI';
import { exportToCsv } from '../lib/dataService';

interface ReportsViewProps {
  reports: ReportRecord[];
  globalSearch: string;
  onUpdateReport: (id: string, patch: Partial<ReportRecord>) => Promise<void>;
}

export function ReportsView({
  reports,
  globalSearch,
  onUpdateReport,
}: ReportsViewProps) {
  const [tab, setTab] = useState<'all' | ReportStatus>('all');
  const [localSearch, setLocalSearch] = useState('');

  const pendingCount = reports.filter((r) => r.status === 'pending').length;
  const reviewCount = reports.filter((r) => r.status === 'under_review').length;
  const bannedCount = reports.filter((r) => r.status === 'actioned').length;
  const dismissedCount = reports.filter((r) => r.status === 'dismissed').length;

  const filtered = useMemo(() => {
    const q = (localSearch || globalSearch).trim().toLowerCase();
    return reports.filter((r) => {
      if (tab !== 'all' && r.status !== tab) return false;
      if (!q) return true;
      return (
        r.reportedUser.toLowerCase().includes(q) ||
        r.reason.toLowerCase().includes(q) ||
        r.reporterName.toLowerCase().includes(q) ||
        r.reportedCode.toLowerCase().includes(q)
      );
    });
  }, [reports, tab, localSearch, globalSearch]);

  const reasonTone = (reason: ReportRecord['reason']) => {
    if (reason === 'Harassment' || reason === 'Hate Speech') return 'danger' as const;
    if (reason === 'Impersonation') return 'warning' as const;
    return 'info' as const;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Reports" value={reports.length.toLocaleString()} tone="pink" icon={<Flag className="w-5 h-5" />} />
        <KpiCard label="Pending Review" value={pendingCount.toLocaleString()} tone="gold" icon={<Clock className="w-5 h-5" />} />
        <KpiCard label="Users Banned" value={bannedCount.toLocaleString()} tone="rose" icon={<ShieldBan className="w-5 h-5" />} />
        <KpiCard label="Dismissed" value={dismissedCount.toLocaleString()} tone="violet" icon={<CheckCircle2 className="w-5 h-5" />} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20">
          {([
            ['all', 'All Reports'],
            ['pending', `Pending (${pendingCount})`],
            ['under_review', `Under Review (${reviewCount})`],
            ['actioned', 'Actioned'],
            ['dismissed', 'Dismissed'],
          ] as Array<['all' | ReportStatus, string]>).map(([id, label]) => (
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
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter by user…"
            className="h-9 px-3 rounded-xl bg-white/[0.05] border border-purple-400/20 text-xs text-white placeholder:text-purple-300/45 focus:border-pink-400 focus:outline-none w-44"
          />
          <button
            type="button"
            onClick={() =>
              exportToCsv(
                'nexo-reports.csv',
                ['Reported User', 'Code', 'Reason', 'Details', 'Reporter', 'Date', 'Status'],
                filtered.map((r) => [r.reportedUser, r.reportedCode, r.reason, r.details, r.reporterName, r.dateLabel, r.status])
              )
            }
            className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="nexo-card rounded-2xl p-10 text-center">
          <h3 className="text-base font-semibold text-white">Moderation queue is clear (0 reports)</h3>
          <p className="text-sm text-purple-200/65 mt-1">New reports submitted from your app will appear here live.</p>
        </div>
      ) : (
        <div className="nexo-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]">
                  <th className="py-3.5 px-5">Reported User</th>
                  <th className="py-3.5 px-3">Reason</th>
                  <th className="py-3.5 px-3">Reporter</th>
                  <th className="py-3.5 px-3">Date</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3 min-w-[160px]">
                        <AvatarBadge name={r.reportedUser} color={r.avatarColor} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-white">{r.reportedUser}</p>
                          <p className="text-[11px] text-purple-200/55 font-mono">{r.reportedCode}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 min-w-[200px]">
                      <StatusText label={r.reason} tone={reasonTone(r.reason)} />
                      <p className="text-[11px] text-purple-200/65 mt-1">{r.details}</p>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <p className="text-white font-medium">{r.reporterName}</p>
                      <p className="text-[11px] text-purple-200/55">{r.reporterHandle}</p>
                    </td>
                    <td className="py-3 px-3 text-purple-200/70 whitespace-nowrap">{r.dateLabel}</td>
                    <td className="py-3 px-3">
                      <StatusText
                        label={
                          r.status === 'actioned'
                            ? 'Actioned'
                            : r.status === 'under_review'
                            ? 'Under Review'
                            : r.status === 'dismissed'
                            ? 'Dismissed'
                            : 'Pending'
                        }
                        tone={
                          r.status === 'actioned'
                            ? 'success'
                            : r.status === 'under_review'
                            ? 'info'
                            : r.status === 'dismissed'
                            ? 'neutral'
                            : 'warning'
                        }
                      />
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => void onUpdateReport(r.id, { status: 'under_review' })}
                          title="Mark under review"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/30 text-violet-200 font-medium cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3 h-3" />
                          Review
                        </button>
                        <button
                          type="button"
                          onClick={() => void onUpdateReport(r.id, { status: 'actioned' })}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 font-medium cursor-pointer whitespace-nowrap"
                        >
                          <Ban className="w-3 h-3" />
                          Ban
                        </button>
                        <button
                          type="button"
                          onClick={() => void onUpdateReport(r.id, { status: 'dismissed' })}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-purple-100 font-medium cursor-pointer whitespace-nowrap"
                        >
                          <X className="w-3 h-3" />
                          Dismiss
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
    </div>
  );
}
