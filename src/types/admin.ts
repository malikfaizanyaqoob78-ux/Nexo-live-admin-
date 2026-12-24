export type AdminSection =
  | 'dashboard'
  | 'users'
  | 'hosts'
  | 'agencies'
  | 'coinSellers'
  | 'gifts'
  | 'coinPackages'
  | 'banners'
  | 'reports'
  | 'withdraw'
  | 'settings';

export type AdminRole = 'super_admin' | 'admin' | 'moderator';

export interface AdminUserDoc {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type UserStatus = 'active' | 'banned' | 'device_banned';

export interface PlatformUser {
  id: string;
  displayName: string;
  handle: string;
  email: string;
  userCode: string;
  deviceId: string;
  level: number;
  coins: number;
  playsToday: number;
  viewsToday: number;
  status: UserStatus;
  online: boolean;
  joinedDate: string;
  avatarColor: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type HostStatus = 'pending' | 'approved' | 'rejected';

export interface HostRecord {
  id: string;
  name: string;
  hostCode: string;
  country: string;
  countryFlag: string;
  level: number;
  earnings: number;
  earningsDelta: number;
  isLive: boolean;
  watching: number;
  status: HostStatus;
  appliedDate: string;
  avatarColor: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AgencyStatus = 'pending' | 'approved' | 'suspended';

export interface AgencyRecord {
  id: string;
  name: string;
  handle: string;
  ownerName: string;
  hostsCount: number;
  commissionPct: number;
  earnings: number;
  status: AgencyStatus;
  verified: boolean;
  accentColor: string;
  initials: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type SellerStatus = 'active' | 'pending' | 'banned';

export interface CoinSellerRecord {
  id: string;
  name: string;
  sellerCode: string;
  country: string;
  countryFlag: string;
  coinsBalance: number;
  soldToday: number;
  soldDelta: number;
  rating: number;
  reviewsCount: number;
  verified: boolean;
  status: SellerStatus;
  avatarColor: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type GiftCategory = 'Love' | 'Luxury' | 'Effects' | 'Special' | 'Classic';
export type GiftArtworkKey = 'rose' | 'lion' | 'jet' | 'diamond' | 'galaxy' | 'crown' | 'custom';

export interface GiftRecord {
  id: string;
  name: string;
  category: GiftCategory;
  coinPrice: number;
  active: boolean;
  imageUrl: string;
  videoUrl?: string;
  artworkKey: GiftArtworkKey;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type PackageTier = 'starter' | 'popular' | 'best_value' | 'vip';

export interface CoinPackageRecord {
  id: string;
  tier: PackageTier;
  badgeLabel: string;
  coins: number;
  isUnlimited: boolean;
  priceUsd: number;
  comparePriceUsd: number;
  bonusPct: number;
  features: string[];
  salesCount: number;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type BannerTheme = 'events' | 'pk_battle' | 'rewards' | 'challenge';

export interface BannerRecord {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  placement: string;
  position: string;
  impressions: number;
  clicks: number;
  active: boolean;
  theme: BannerTheme;
  imageUrl: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ReportReason =
  | 'Harassment'
  | 'Spam / Scam'
  | 'Inappropriate Content'
  | 'Hate Speech'
  | 'Impersonation';

export type ReportStatus = 'pending' | 'under_review' | 'actioned' | 'dismissed';

export interface ReportRecord {
  id: string;
  reportedUser: string;
  reportedHandle: string;
  reportedCode: string;
  reason: ReportReason;
  details: string;
  reporterName: string;
  reporterHandle: string;
  dateLabel: string;
  status: ReportStatus;
  avatarColor: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type WithdrawMethod = 'PayPal' | 'Bank Transfer' | 'UPI' | 'Wise';
export type KycStatus = 'verified' | 'pending' | 'rejected';
export type WithdrawStatus = 'pending' | 'approved' | 'rejected';

export interface WithdrawRequestRecord {
  id: string;
  userName: string;
  handle: string;
  email: string;
  userCode: string;
  amountUsd: number;
  method: WithdrawMethod;
  kycStatus: KycStatus;
  status: WithdrawStatus;
  requestedDate: string;
  dob: string;
  country: string;
  idType: string;
  idNumberMasked: string;
  selfieConfidence: number;
  avatarColor: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PlatformSettings {
  appName: string;
  adminEmail: string;
  coinRatePerUsd: number;
  withdrawMinimumUsd: number;
  supportEmail: string;
  timezone: string;
  maintenanceMode: boolean;
  showMaintenanceNotice: boolean;
  maintenanceStart: string;
  updatedBy: string;
  updatedAt?: unknown;
}

export interface AdminActivityRecord {
  id: string;
  title: string;
  description: string;
  category: 'users' | 'hosts' | 'withdraw' | 'gifts' | 'settings' | 'reports';
  read: boolean;
  actorEmail: string;
  createdAt?: unknown;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'error' | 'info';
}

export interface AdminDataset {
  users: PlatformUser[];
  hosts: HostRecord[];
  agencies: AgencyRecord[];
  coinSellers: CoinSellerRecord[];
  gifts: GiftRecord[];
  coinPackages: CoinPackageRecord[];
  banners: BannerRecord[];
  reports: ReportRecord[];
  withdrawRequests: WithdrawRequestRecord[];
  admins: AdminUserDoc[];
  activity: AdminActivityRecord[];
  settings: PlatformSettings;
}
