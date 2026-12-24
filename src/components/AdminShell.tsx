import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Video,
  Building2,
  Coins,
  Gift,
  Gem,
  Image as ImageIcon,
  Flag,
  Wallet,
  Settings,
  Search,
  Bell,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  RefreshCw,
  Check,
  Radio,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AdminActivityRecord, AdminSection } from '../types/admin';
import { AvatarBadge, NexoLogo } from './SharedUI';

interface AdminShellProps {
  activeSection: AdminSection;
  onSelectSection: (section: AdminSection) => void;
  user: User;
  role: string;
  globalSearch: string;
  onGlobalSearchChange: (val: string) => void;
  activity: AdminActivityRecord[];
  onMarkAllRead: () => void;
  onRefresh: () => void;
  refreshing: boolean;
  onLogout: () => void;
  pendingCounts: {
    hosts: number;
    agencies: number;
    reports: number;
    withdraw: number;
  };
  maintenanceMode: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: AdminSection;
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'hosts', label: 'Hosts', icon: Video },
  { id: 'agencies', label: 'Agencies', icon: Building2 },
  { id: 'coinSellers', label: 'Coin Sellers', icon: Coins },
  { id: 'gifts', label: 'Gifts', icon: Gift },
  { id: 'coinPackages', label: 'Coin Packages', icon: Gem },
  { id: 'banners', label: 'Banners', icon: ImageIcon },
  { id: 'reports', label: 'Reports', icon: Flag },
  { id: 'withdraw', label: 'Withdraw Requests', icon: Wallet },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const SECTION_TITLES: Record<AdminSection, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: "Welcome back, here's what's happening on NEXO Live today." },
  users: { title: 'Users Management', subtitle: 'View, search, and manage all registered users on NEXO Live.' },
  hosts: { title: 'Hosts', subtitle: 'Manage, review, and approve live host applications.' },
  agencies: { title: 'Agencies', subtitle: 'Manage and approve agency partners and commissions.' },
  coinSellers: { title: 'Coin Sellers', subtitle: 'Manage, monitor, and supply verified coin sellers.' },
  gifts: { title: 'Gifts Management', subtitle: 'Manage live gifts, pricing, and availability on NEXO Live.' },
  coinPackages: { title: 'Coin Packages', subtitle: 'Manage in-app coin bundles, pricing, and VIP offers.' },
  banners: { title: 'Banners', subtitle: 'Manage promotional banners displayed across NEXO Live.' },
  reports: { title: 'Reports', subtitle: 'Review and act on user reports across live streams and chats.' },
  withdraw: { title: 'Withdraw Requests', subtitle: 'Review, verify KYC documents, and process payouts securely.' },
  settings: { title: 'Settings', subtitle: 'Manage platform configuration, maintenance mode, and admins.' },
};

export function AdminShell({
  activeSection,
  onSelectSection,
  user,
  role,
  globalSearch,
  onGlobalSearchChange,
  activity,
  onMarkAllRead,
  onRefresh,
  refreshing,
  onLogout,
  pendingCounts,
  maintenanceMode,
  children,
}: AdminShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = activity.filter((a) => !a.read).length;
  const meta = SECTION_TITLES[activeSection];

  const getBadgeCount = (id: AdminSection): number => {
    if (id === 'hosts') return pendingCounts.hosts;
    if (id === 'agencies') return pendingCounts.agencies;
    if (id === 'reports') return pendingCounts.reports;
    if (id === 'withdraw') return pendingCounts.withdraw;
    return 0;
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-[#120628]/95 border-r border-purple-400/15">
      <div className="px-5 py-5 flex items-center justify-between border-b border-white/[0.06]">
        <NexoLogo />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden w-8 h-8 rounded-lg bg-white/5 text-purple-200 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          const badge = getBadgeCount(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectSection(item.id);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'nexo-nav-active text-white'
                  : 'text-purple-200/70 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {badge > 0 && (
                <span
                  className={`text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-white/25 text-white' : 'bg-pink-500/20 text-pink-300'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom admin summary */}
      <div className="p-3.5 space-y-3 border-t border-white/[0.06]">
        <div className="rounded-2xl p-3.5 bg-gradient-to-br from-pink-500/20 via-purple-600/20 to-violet-900/30 border border-pink-400/30">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <ShieldCheck className="w-4 h-4 text-pink-300 shrink-0" />
            <span>Super Admin Access</span>
          </div>
          <p className="text-[11px] text-purple-200/70 mt-1">
            {maintenanceMode ? 'Maintenance mode is enabled' : 'Connected to Firestore live'}
          </p>
          <div className="mt-2.5 flex items-center gap-2 py-1.5 px-2.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-200">
            <Radio className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Real-Time App Sync ON</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-1.5">
          <AvatarBadge name={user.displayName || user.email || 'Admin'} color="#ec4899" size="sm" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">
              {user.displayName || 'Super Admin'}
            </p>
            <p className="text-[11px] text-purple-200/60 truncate">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Logout"
            aria-label="Logout"
            className="w-8 h-8 rounded-lg hover:bg-rose-500/20 text-purple-200/75 hover:text-rose-300 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen nexo-canvas flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[264px] max-w-[82vw] h-full z-10">{sidebarContent}</aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-[#110627]/80 backdrop-blur-xl border-b border-purple-400/15 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-9 h-9 rounded-xl bg-white/5 border border-purple-400/20 text-purple-100 flex items-center justify-center cursor-pointer shrink-0"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold font-display text-white truncate leading-tight">
                  {meta.title}
                </h1>
                <p className="hidden sm:block text-xs text-purple-200/60 truncate mt-0.5">
                  {meta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="relative hidden md:block w-56 lg:w-64">
                <Search className="w-4 h-4 text-purple-300/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={globalSearch}
                  onChange={(e) => onGlobalSearchChange(e.target.value)}
                  placeholder="Search users, hosts, IDs…"
                  className="w-full h-9 pl-9 pr-3 rounded-xl bg-white/[0.05] border border-purple-400/20 focus:border-pink-400/60 focus:outline-none text-xs text-white placeholder:text-purple-300/45 transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                aria-label="Refresh data"
                title="Refresh from Firestore"
                className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-purple-100 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label="Notifications"
                  className="relative w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-purple-100 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-pink-500 text-[10px] font-bold text-white flex items-center justify-center tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl nexo-card border border-purple-400/30 shadow-2xl overflow-hidden z-40">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                      <span className="text-xs font-semibold text-white">Notifications</span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            onMarkAllRead();
                            setNotifOpen(false);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] text-pink-300 hover:text-pink-200 cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-white/[0.06]">
                      {activity.length === 0 ? (
                        <p className="p-4 text-xs text-purple-200/60 text-center">No recent activity</p>
                      ) : (
                        activity.slice(0, 8).map((item) => (
                          <div
                            key={item.id}
                            className={`px-4 py-3 text-left ${!item.read ? 'bg-pink-500/[0.06]' : ''}`}
                          >
                            <p className="text-xs font-medium text-white">{item.title}</p>
                            <p className="text-[11px] text-purple-200/65 mt-0.5">{item.description}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-white/10">
                <AvatarBadge
                  name={user.displayName || user.email || 'Admin'}
                  color="#a855f7"
                  size="sm"
                />
                <div className="leading-tight hidden xl:block">
                  <p className="text-xs font-semibold text-white whitespace-nowrap">
                    {user.displayName || 'Admin'}
                  </p>
                  <p className="text-[11px] text-purple-200/60 capitalize whitespace-nowrap">
                    {role.replace('_', ' ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {maintenanceMode && (
            <div className="mt-3 rounded-xl bg-amber-500/15 border border-amber-400/35 px-3.5 py-2 text-xs text-amber-200 flex items-center justify-between gap-3">
              <span>Maintenance Mode is currently ON. Regular users cannot access the app.</span>
              <button
                type="button"
                onClick={() => onSelectSection('settings')}
                className="text-amber-100 underline underline-offset-2 font-medium whitespace-nowrap cursor-pointer"
              >
                Manage
              </button>
            </div>
          )}
        </header>

        {/* Scrollable page body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
