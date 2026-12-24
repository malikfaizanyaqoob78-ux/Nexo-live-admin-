import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  limit,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import {
  db,
  auth,
  BOOTSTRAP_SUPER_ADMIN_EMAIL,
  OperationType,
  handleFirestoreError,
} from './firebase';
import type {
  AdminActivityRecord,
  AdminDataset,
  AdminUserDoc,
  AgencyRecord,
  BannerRecord,
  CoinPackageRecord,
  CoinSellerRecord,
  GiftRecord,
  HostRecord,
  PlatformSettings,
  PlatformUser,
  ReportRecord,
  WithdrawRequestRecord,
} from '../types/admin';

// Exact generated asset paths from Phase 1
export const GIFT_ROSE_IMG = '/src/assets/images/gift_rose_1798034948339.jpg';
export const GIFT_LION_IMG = '/src/assets/images/gift_lion_1798034948041.jpg';
export const GIFT_JET_IMG = '/src/assets/images/gift_jet_1798034949050.jpg';
export const GIFT_CROWN_IMG = '/src/assets/images/gift_crown_1798034948187.jpg';
export const PKG_COINS_IMG = '/src/assets/images/pkg_gold_coins_1798034948767.jpg';
export const BANNER_PK_IMG = '/src/assets/images/banner_pk_battle_1798034948423.jpg';

export const DEFAULT_SETTINGS: PlatformSettings = {
  appName: 'NEXO Live',
  adminEmail: BOOTSTRAP_SUPER_ADMIN_EMAIL,
  coinRatePerUsd: 100,
  withdrawMinimumUsd: 10,
  supportEmail: 'support@nexolive.app',
  timezone: 'UTC +05:00 (PKT)',
  maintenanceMode: false,
  showMaintenanceNotice: true,
  maintenanceStart: 'Immediately',
  updatedBy: BOOTSTRAP_SUPER_ADMIN_EMAIL,
};

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

export function clampStr(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export function clampCode(val: string, fallback: string): string {
  const clean = val.trim().toUpperCase().replace(/[^A-Z0-9\-]/g, '');
  return (clean.length >= 3 ? clean : fallback).slice(0, 24);
}

async function listCollection<T extends { id: string }>(path: string, maxItems = 50): Promise<T[]> {
  try {
    const q = query(collection(db, path), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<T, 'id'>) } as T));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllAdminData(): Promise<AdminDataset> {
  const [
    users,
    hosts,
    agencies,
    coinSellers,
    gifts,
    coinPackages,
    banners,
    reports,
    withdrawRequests,
    admins,
    activity,
  ] = await Promise.all([
    listCollection<PlatformUser>('users', 50),
    listCollection<HostRecord>('hosts', 50),
    listCollection<AgencyRecord>('agencies', 50),
    listCollection<CoinSellerRecord>('coinSellers', 50),
    listCollection<GiftRecord>('gifts', 50),
    listCollection<CoinPackageRecord>('coinPackages', 30),
    listCollection<BannerRecord>('banners', 30),
    listCollection<ReportRecord>('reports', 50),
    listCollection<WithdrawRequestRecord>('withdrawRequests', 50),
    listCollection<AdminUserDoc>('admins', 30),
    listCollection<AdminActivityRecord>('activity', 30),
  ]);

  let settings = DEFAULT_SETTINGS;
  try {
    const sSnap = await getDoc(doc(db, 'settings', 'platform'));
    if (sSnap.exists()) {
      settings = { ...DEFAULT_SETTINGS, ...(sSnap.data() as Partial<PlatformSettings>) };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'settings/platform');
  }

  return {
    users,
    hosts,
    agencies,
    coinSellers,
    gifts,
    coinPackages,
    banners,
    reports,
    withdrawRequests,
    admins,
    activity,
    settings,
  };
}

export function subscribeAdminCollections(
  onPatch: (patch: Partial<AdminDataset>) => void,
  onError: (err: unknown) => void
): () => void {
  const unsubs: Array<() => void> = [];

  const watchList = <K extends keyof AdminDataset>(
    key: K,
    path: string,
    maxItems = 50
  ) => {
    const q = query(collection(db, path), limit(maxItems));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Record<string, unknown>) }));
        onPatch({ [key]: rows } as unknown as Partial<AdminDataset>);
      },
      (error) => {
        console.error(`Live sync error on ${path}:`, error);
        onError(error);
      }
    );
    unsubs.push(unsub);
  };

  watchList('users', 'users', 50);
  watchList('hosts', 'hosts', 50);
  watchList('agencies', 'agencies', 50);
  watchList('coinSellers', 'coinSellers', 50);
  watchList('gifts', 'gifts', 50);
  watchList('coinPackages', 'coinPackages', 30);
  watchList('banners', 'banners', 30);
  watchList('reports', 'reports', 50);
  watchList('withdrawRequests', 'withdrawRequests', 50);
  watchList('activity', 'activity', 30);

  const settingsUnsub = onSnapshot(
    doc(db, 'settings', 'platform'),
    (snap) => {
      if (snap.exists()) {
        onPatch({
          settings: { ...DEFAULT_SETTINGS, ...(snap.data() as Partial<PlatformSettings>) },
        });
      } else {
        onPatch({ settings: DEFAULT_SETTINGS });
      }
    },
    (error) => {
      console.error('Live sync error on settings/platform:', error);
    }
  );
  unsubs.push(settingsUnsub);

  return () => {
    unsubs.forEach((fn) => fn());
  };
}

const RESETTABLE_COLLECTIONS = [
  'users',
  'hosts',
  'agencies',
  'coinSellers',
  'gifts',
  'coinPackages',
  'banners',
  'reports',
  'withdrawRequests',
  'activity',
];

export async function clearAllFirestoreData(): Promise<number> {
  let deletedCount = 0;
  try {
    for (const colName of RESETTABLE_COLLECTIONS) {
      const q = query(collection(db, colName), limit(200));
      const snap = await getDocs(q);
      if (snap.empty) continue;
      const batch = writeBatch(db);
      snap.docs.forEach((d) => {
        batch.delete(d.ref);
        deletedCount += 1;
      });
      await batch.commit();
    }
    return deletedCount;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'reset_all_collections');
  }
}

export async function logAdminActivity(
  title: string,
  description: string,
  category: AdminActivityRecord['category']
): Promise<AdminActivityRecord> {
  const id = makeSafeId('act');
  const payload = {
    title: clampStr(title, 80),
    description: clampStr(description, 180),
    category,
    read: false,
    actorEmail: clampStr(auth.currentUser?.email || BOOTSTRAP_SUPER_ADMIN_EMAIL, 160),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'activity', id), payload);
    return { id, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `activity/${id}`);
  }
}

export async function createDocumentRecord<T extends Record<string, unknown>>(
  collectionName: string,
  payload: T,
  prefix: string
): Promise<string> {
  const id = makeSafeId(prefix);
  const path = `${collectionName}/${id}`;
  try {
    await setDoc(doc(db, collectionName, id), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateDocumentRecord(
  collectionName: string,
  id: string,
  patch: Record<string, unknown>
): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    await updateDoc(doc(db, collectionName, id), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteDocumentRecord(collectionName: string, id: string): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePlatformSettings(settings: PlatformSettings): Promise<void> {
  const path = 'settings/platform';
  try {
    await setDoc(doc(db, 'settings', 'platform'), {
      appName: clampStr(settings.appName, 30) || 'NEXO Live',
      adminEmail: clampStr(settings.adminEmail, 160),
      coinRatePerUsd: Math.max(1, Math.min(100000, Number(settings.coinRatePerUsd) || 100)),
      withdrawMinimumUsd: Math.max(1, Math.min(10000, Number(settings.withdrawMinimumUsd) || 10)),
      supportEmail: clampStr(settings.supportEmail, 160),
      timezone: clampStr(settings.timezone, 48),
      maintenanceMode: Boolean(settings.maintenanceMode),
      showMaintenanceNotice: Boolean(settings.showMaintenanceNotice),
      maintenanceStart: clampStr(settings.maintenanceStart, 40) || 'Immediately',
      updatedBy: clampStr(auth.currentUser?.email || BOOTSTRAP_SUPER_ADMIN_EMAIL, 100),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertAdminDoc(
  uid: string,
  email: string,
  displayName: string,
  role: AdminUserDoc['role'],
  active = true
): Promise<void> {
  const cleanUid = uid.trim().replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 128);
  const path = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      email: clampStr(email, 160),
      displayName: clampStr(displayName, 80),
      role,
      active,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function markAllActivityRead(items: AdminActivityRecord[]): Promise<void> {
  const unread = items.filter((item) => !item.read);
  if (unread.length === 0) return;
  try {
    const batch = writeBatch(db);
    unread.slice(0, 20).forEach((item) => {
      batch.update(doc(db, 'activity', item.id), { read: true });
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, 'activity');
  }
}

export async function seedSampleAdminData(): Promise<void> {
  const ts = serverTimestamp();
  const batch = writeBatch(db);

  // Users (6 rows matching screenshot vibe)
  const usersData: Array<[string, Omit<PlatformUser, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['usr-aisha', { displayName: 'Aisha', handle: '@aisha_live', email: 'aisha.live@gmail.com', userCode: 'NX982134', deviceId: 'DVC-8F3A92X1', level: 12, coins: 24500, playsToday: 128, viewsToday: 12400, status: 'active', online: true, joinedDate: 'Apr 12, 2025', avatarColor: '#ec4899' }],
    ['usr-mia', { displayName: 'Mia', handle: '@mia.official', email: 'mia.official@gmail.com', userCode: 'NX771209', deviceId: 'DVC-7B21KQ8P', level: 15, coins: 18200, playsToday: 94, viewsToday: 8700, status: 'active', online: true, joinedDate: 'Apr 11, 2025', avatarColor: '#a855f7' }],
    ['usr-sophia', { displayName: 'Sophia', handle: '@sophia', email: 'sophia.nx@gmail.com', userCode: 'NX654321', deviceId: 'DVC-9A7C3M2L', level: 18, coins: 42800, playsToday: 210, viewsToday: 21100, status: 'active', online: true, joinedDate: 'Apr 11, 2025', avatarColor: '#f43f8e' }],
    ['usr-ananya', { displayName: 'Ananya', handle: '@ananya', email: 'ananya.k@gmail.com', userCode: 'NX510876', deviceId: 'DVC-4E6F1R9T', level: 10, coins: 9600, playsToday: 47, viewsToday: 3200, status: 'active', online: false, joinedDate: 'Apr 10, 2025', avatarColor: '#8b5cf6' }],
    ['usr-sakura', { displayName: 'Sakura', handle: '@sakura.live', email: 'sakura.live@gmail.com', userCode: 'NX448219', deviceId: 'DVC-2D8H5N6B', level: 14, coins: 31400, playsToday: 76, viewsToday: 6800, status: 'banned', online: false, joinedDate: 'Apr 10, 2025', avatarColor: '#d946ef' }],
    ['usr-luna', { displayName: 'Luna', handle: '@luna.h', email: 'luna.h@gmail.com', userCode: 'NX390145', deviceId: 'DVC-6C9P4Q7M', level: 16, coins: 27900, playsToday: 0, viewsToday: 0, status: 'device_banned', online: false, joinedDate: 'Apr 9, 2025', avatarColor: '#6366f1' }],
  ];
  usersData.forEach(([id, data]) => {
    batch.set(doc(db, 'users', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Hosts (7 rows)
  const hostsData: Array<[string, Omit<HostRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['hst-2481', { name: 'Sofia Martinez', hostCode: 'HST-2481', country: 'Spain', countryFlag: 'ES', level: 12, earnings: 4820, earningsDelta: 18, isLive: true, watching: 2400, status: 'pending', appliedDate: '12 May 2025', avatarColor: '#ec4899' }],
    ['hst-2479', { name: 'Aisha Khan', hostCode: 'HST-2479', country: 'Pakistan', countryFlag: 'PK', level: 10, earnings: 3640, earningsDelta: 12, isLive: true, watching: 1800, status: 'pending', appliedDate: '11 May 2025', avatarColor: '#10b981' }],
    ['hst-2476', { name: 'Emma Wilson', hostCode: 'HST-2476', country: 'United Kingdom', countryFlag: 'GB', level: 9, earnings: 2980, earningsDelta: 9, isLive: false, watching: 0, status: 'approved', appliedDate: '10 May 2025', avatarColor: '#8b5cf6' }],
    ['hst-2473', { name: 'Lucas Silva', hostCode: 'HST-2473', country: 'Brazil', countryFlag: 'BR', level: 11, earnings: 5210, earningsDelta: 22, isLive: true, watching: 3100, status: 'approved', appliedDate: '09 May 2025', avatarColor: '#f59e0b' }],
    ['hst-2468', { name: 'Mei Chen', hostCode: 'HST-2468', country: 'China', countryFlag: 'CN', level: 8, earnings: 2150, earningsDelta: 7, isLive: false, watching: 0, status: 'pending', appliedDate: '08 May 2025', avatarColor: '#f43f5e' }],
    ['hst-2465', { name: 'Fatima Noor', hostCode: 'HST-2465', country: 'UAE', countryFlag: 'AE', level: 13, earnings: 6430, earningsDelta: 26, isLive: true, watching: 4200, status: 'approved', appliedDate: '07 May 2025', avatarColor: '#a855f7' }],
    ['hst-2461', { name: 'Isabella Rossi', hostCode: 'HST-2461', country: 'Italy', countryFlag: 'IT', level: 7, earnings: 1870, earningsDelta: 5, isLive: false, watching: 0, status: 'rejected', appliedDate: '06 May 2025', avatarColor: '#6366f1' }],
  ];
  hostsData.forEach(([id, data]) => {
    batch.set(doc(db, 'hosts', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Agencies (6 cards)
  const agenciesData: Array<[string, Omit<AgencyRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['ag-velvet', { name: 'Velvet Nights', handle: '@velvetnights', ownerName: 'Sophia Ramirez', hostsCount: 48, commissionPct: 15, earnings: 12480, status: 'pending', verified: true, accentColor: '#ec4899', initials: 'VN' }],
    ['ag-luna', { name: 'Luna Live', handle: '@lunalive', ownerName: 'Daniel Kim', hostsCount: 36, commissionPct: 20, earnings: 9320, status: 'pending', verified: true, accentColor: '#8b5cf6', initials: 'LL' }],
    ['ag-moonlight', { name: 'Moonlight Agency', handle: '@moonlightagency', ownerName: 'Emma Wilson', hostsCount: 29, commissionPct: 12, earnings: 7845, status: 'pending', verified: true, accentColor: '#a855f7', initials: 'MA' }],
    ['ag-pink', { name: 'Pink Palace', handle: '@pinkpalace', ownerName: 'Lucas Moore', hostsCount: 62, commissionPct: 18, earnings: 18240, status: 'approved', verified: true, accentColor: '#f43f8e', initials: 'PP' }],
    ['ag-starhaus', { name: 'StarHaus', handle: '@starhaus', ownerName: 'Ava Thompson', hostsCount: 41, commissionPct: 15, earnings: 14610, status: 'approved', verified: true, accentColor: '#c026d3', initials: 'SH' }],
    ['ag-novastars', { name: 'Nova Stars', handle: '@novastars', ownerName: 'Noah Bennett', hostsCount: 37, commissionPct: 22, earnings: 11920, status: 'approved', verified: true, accentColor: '#6366f1', initials: 'NS' }],
  ];
  agenciesData.forEach(([id, data]) => {
    batch.set(doc(db, 'agencies', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Coin Sellers (6 rows)
  const sellersData: Array<[string, Omit<CoinSellerRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['cs-10248', { name: 'Arham Khan', sellerCode: 'CS-10248', country: 'Pakistan', countryFlag: 'PK', coinsBalance: 2450000, soldToday: 184500, soldDelta: 22, rating: 4.9, reviewsCount: 312, verified: true, status: 'active', avatarColor: '#10b981' }],
    ['cs-10247', { name: 'Sofia Martinez', sellerCode: 'CS-10247', country: 'Spain', countryFlag: 'ES', coinsBalance: 1890000, soldToday: 142300, soldDelta: 16, rating: 4.8, reviewsCount: 276, verified: true, status: 'active', avatarColor: '#ec4899' }],
    ['cs-10231', { name: 'Liam Carter', sellerCode: 'CS-10231', country: 'United Kingdom', countryFlag: 'GB', coinsBalance: 1620500, soldToday: 128700, soldDelta: 11, rating: 4.7, reviewsCount: 198, verified: true, status: 'active', avatarColor: '#8b5cf6' }],
    ['cs-10219', { name: 'Aisha Rahman', sellerCode: 'CS-10219', country: 'United Arab Emirates', countryFlag: 'AE', coinsBalance: 1275000, soldToday: 98400, soldDelta: 9, rating: 4.9, reviewsCount: 421, verified: true, status: 'active', avatarColor: '#f59e0b' }],
    ['cs-10198', { name: 'Noah Kim', sellerCode: 'CS-10198', country: 'South Korea', countryFlag: 'KR', coinsBalance: 980000, soldToday: 76200, soldDelta: 14, rating: 4.6, reviewsCount: 156, verified: false, status: 'pending', avatarColor: '#6366f1' }],
    ['cs-10152', { name: 'Emma Wilson', sellerCode: 'CS-10152', country: 'United States', countryFlag: 'US', coinsBalance: 540000, soldToday: 31500, soldDelta: 5, rating: 4.5, reviewsCount: 87, verified: false, status: 'banned', avatarColor: '#ef4444' }],
  ];
  sellersData.forEach(([id, data]) => {
    batch.set(doc(db, 'coinSellers', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Gifts (6 cards using our generated artwork + bespoke SVG fallbacks for Diamond & Galaxy)
  const giftsData: Array<[string, Omit<GiftRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['gift-rose', { name: 'Rose', category: 'Love', coinPrice: 100, active: true, imageUrl: GIFT_ROSE_IMG, artworkKey: 'rose' }],
    ['gift-lion', { name: 'Lion', category: 'Luxury', coinPrice: 1000, active: true, imageUrl: GIFT_LION_IMG, artworkKey: 'lion' }],
    ['gift-jet', { name: 'Jet', category: 'Effects', coinPrice: 5000, active: true, imageUrl: GIFT_JET_IMG, artworkKey: 'jet' }],
    ['gift-diamond', { name: 'Diamond Ring', category: 'Luxury', coinPrice: 2500, active: true, imageUrl: '', artworkKey: 'diamond' }],
    ['gift-galaxy', { name: 'Galaxy', category: 'Special', coinPrice: 10000, active: true, imageUrl: '', artworkKey: 'galaxy' }],
    ['gift-crown', { name: 'Crown', category: 'Classic', coinPrice: 7500, active: true, imageUrl: GIFT_CROWN_IMG, artworkKey: 'crown' }],
  ];
  giftsData.forEach(([id, data]) => {
    batch.set(doc(db, 'gifts', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Coin Packages (4 tiers)
  const pkgsData: Array<[string, Omit<CoinPackageRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['pkg-starter', { tier: 'starter', badgeLabel: 'STARTER', coins: 100, isUnlimited: false, priceUsd: 1.0, comparePriceUsd: 1.49, bonusPct: 0, features: ['Instant delivery', 'Standard coins'], salesCount: 4120, active: true }],
    ['pkg-popular', { tier: 'popular', badgeLabel: 'POPULAR', coins: 550, isUnlimited: false, priceUsd: 5.0, comparePriceUsd: 6.99, bonusPct: 10, features: ['Instant delivery', '+10% bonus coins', 'Best for regular users'], salesCount: 5230, active: true }],
    ['pkg-best', { tier: 'best_value', badgeLabel: 'BEST VALUE', coins: 1200, isUnlimited: false, priceUsd: 10.0, comparePriceUsd: 14.99, bonusPct: 25, features: ['Instant delivery', '+25% bonus coins', 'Best for power users'], salesCount: 2410, active: true }],
    ['pkg-vip', { tier: 'vip', badgeLabel: 'VIP EXCLUSIVE', coins: 5000, isUnlimited: true, priceUsd: 24.99, comparePriceUsd: 39.99, bonusPct: 50, features: ['Instant delivery', '+50% bonus coins', 'VIP badge & frame', 'Exclusive rewards'], salesCount: 1087, active: true }],
  ];
  pkgsData.forEach(([id, data]) => {
    batch.set(doc(db, 'coinPackages', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Banners (4 cards)
  const bannersData: Array<[string, Omit<BannerRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['bnr-events', { title: 'Popular Events', subtitle: 'LIVE · JOIN · WIN BIG REWARDS', ctaLabel: 'Explore Now', placement: 'Home Page · Top Banner', position: 'Top Banner', impressions: 482300, clicks: 18200, active: true, theme: 'events', imageUrl: '' }],
    ['bnr-pk', { title: 'PK Battle', subtitle: '1V1 LIVE · WINNER TAKES ALL', ctaLabel: 'Battle Now', placement: 'Live Page · Hero Banner', position: 'Hero Banner', impressions: 391700, clicks: 14600, active: true, theme: 'pk_battle', imageUrl: BANNER_PK_IMG }],
    ['bnr-rewards', { title: 'Live Stream Rewards', subtitle: 'Earn Coins · Get Gifts', ctaLabel: 'Start Streaming', placement: 'Home Page · Side Banner', position: 'Side Banner', impressions: 276100, clicks: 9800, active: true, theme: 'rewards', imageUrl: '' }],
    ['bnr-challenge', { title: 'New Host Challenge', subtitle: 'Join & Get Bonus', ctaLabel: 'Join Now', placement: 'Events Page · Middle Banner', position: 'Middle Banner', impressions: 142500, clicks: 4300, active: false, theme: 'challenge', imageUrl: '' }],
  ];
  bannersData.forEach(([id, data]) => {
    batch.set(doc(db, 'banners', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Reports (6 rows)
  const reportsData: Array<[string, Omit<ReportRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['rpt-88291', { reportedUser: 'xDarkViper', reportedHandle: '@xdarkviper', reportedCode: 'NX-88291', reason: 'Harassment', details: 'Abusive language in live chat', reporterName: 'luna.kim', reporterHandle: '@luna.kim', dateLabel: 'Today, 14:32', status: 'pending', avatarColor: '#ef4444' }],
    ['rpt-73014', { reportedUser: 'MiaShine', reportedHandle: '@miashine', reportedCode: 'NX-73014', reason: 'Spam / Scam', details: 'Repeated links and fake giveaways', reporterName: 'streamhub', reporterHandle: '@streamhub', dateLabel: 'Today, 13:18', status: 'under_review', avatarColor: '#a855f7' }],
    ['rpt-51290', { reportedUser: 'RogueJay', reportedHandle: '@roguejay', reportedCode: 'NX-51290', reason: 'Inappropriate Content', details: 'Policy violation during live broadcast', reporterName: 'aria.live', reporterHandle: '@aria.live', dateLabel: 'Today, 11:47', status: 'pending', avatarColor: '#ec4899' }],
    ['rpt-10483', { reportedUser: 'sophia.wav', reportedHandle: '@sophia.wav', reportedCode: 'NX-10483', reason: 'Hate Speech', details: 'Offensive remarks in voice chat', reporterName: 'kaito_dev', reporterHandle: '@kaito_dev', dateLabel: 'Yesterday, 22:15', status: 'pending', avatarColor: '#f43f5e' }],
    ['rpt-66721', { reportedUser: 'NoScopeNate', reportedHandle: '@noscopenate', reportedCode: 'NX-66721', reason: 'Impersonation', details: 'Account impersonating verified creator', reporterName: 'emma.rose', reporterHandle: '@emma.rose', dateLabel: 'Yesterday, 19:02', status: 'actioned', avatarColor: '#f59e0b' }],
    ['rpt-20913', { reportedUser: 'LunaRay', reportedHandle: '@lunaray', reportedCode: 'NX-20913', reason: 'Harassment', details: 'Targeted trolling in room comments', reporterName: 'darius_07', reporterHandle: '@darius_07', dateLabel: 'Yesterday, 16:44', status: 'dismissed', avatarColor: '#6366f1' }],
  ];
  reportsData.forEach(([id, data]) => {
    batch.set(doc(db, 'reports', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Withdraw Requests + KYC metadata (6 rows)
  const withdrawsData: Array<[string, Omit<WithdrawRequestRecord, 'id' | 'createdAt' | 'updatedAt'>]> = [
    ['wd-2480', { userName: 'Aisha', handle: '@aisha_live', email: 'aisha.live@gmail.com', userCode: 'NXKYC2480', amountUsd: 2450, method: 'PayPal', kycStatus: 'verified', status: 'pending', requestedDate: 'Apr 12, 2025', dob: '04 Aug 1997', country: 'Pakistan', idType: 'National ID Card', idNumberMasked: 'XXXX XXXX 9104', selfieConfidence: 99, avatarColor: '#ec4899' }],
    ['wd-2481', { userName: 'Mia Sharma', handle: '@mia.official', email: 'mia.official@gmail.com', userCode: 'NXKYC2481', amountUsd: 1820, method: 'Bank Transfer', kycStatus: 'pending', status: 'pending', requestedDate: 'Apr 12, 2025', dob: '14 Mar 1998', country: 'India', idType: 'Aadhaar Card', idNumberMasked: 'XXXX XXXX 4821', selfieConfidence: 98, avatarColor: '#a855f7' }],
    ['wd-2482', { userName: 'Sophia', handle: '@sophia.live', email: 'sophia.live@gmail.com', userCode: 'NXKYC2482', amountUsd: 3910, method: 'PayPal', kycStatus: 'verified', status: 'approved', requestedDate: 'Apr 11, 2025', dob: '22 Nov 1995', country: 'Spain', idType: 'Passport', idNumberMasked: 'XXXX XXXX 3329', selfieConfidence: 97, avatarColor: '#f43f8e' }],
    ['wd-2483', { userName: 'Ananya', handle: '@ananya', email: 'ananya.k@gmail.com', userCode: 'NXKYC2483', amountUsd: 960, method: 'UPI', kycStatus: 'pending', status: 'pending', requestedDate: 'Apr 11, 2025', dob: '19 Jan 2000', country: 'India', idType: 'PAN Card', idNumberMasked: 'XXXX XXXX 7712', selfieConfidence: 94, avatarColor: '#8b5cf6' }],
    ['wd-2484', { userName: 'Sakura', handle: '@sakura.live', email: 'sakura.live@gmail.com', userCode: 'NXKYC2484', amountUsd: 1400, method: 'Bank Transfer', kycStatus: 'verified', status: 'pending', requestedDate: 'Apr 10, 2025', dob: '07 Jun 1999', country: 'Japan', idType: 'Driver License', idNumberMasked: 'XXXX XXXX 5520', selfieConfidence: 96, avatarColor: '#d946ef' }],
    ['wd-2485', { userName: 'Luna', handle: '@luna.h', email: 'luna.h@gmail.com', userCode: 'NXKYC2485', amountUsd: 2790, method: 'Wise', kycStatus: 'verified', status: 'pending', requestedDate: 'Apr 10, 2025', dob: '11 Sep 1996', country: 'United Kingdom', idType: 'Passport', idNumberMasked: 'XXXX XXXX 6148', selfieConfidence: 98, avatarColor: '#6366f1' }],
  ];
  withdrawsData.forEach(([id, data]) => {
    batch.set(doc(db, 'withdrawRequests', id), { ...data, createdAt: ts, updatedAt: ts });
  });

  // Settings
  batch.set(doc(db, 'settings', 'platform'), {
    ...DEFAULT_SETTINGS,
    updatedBy: auth.currentUser?.email || BOOTSTRAP_SUPER_ADMIN_EMAIL,
    updatedAt: ts,
  });

  // Initial notifications
  const actsData: Array<[string, Omit<AdminActivityRecord, 'id' | 'createdAt'>]> = [
    ['act-seed-1', { title: 'KYC review pending', description: 'Mia Sharma submitted identity documents for payout withdrawal.', category: 'withdraw', read: false, actorEmail: 'system@nexolive.app' }],
    ['act-seed-2', { title: 'New host application', description: 'Sofia Martinez applied from Spain (LV 12).', category: 'hosts', read: false, actorEmail: 'system@nexolive.app' }],
    ['act-seed-3', { title: 'High-priority report', description: 'xDarkViper was flagged for harassment in live chat.', category: 'reports', read: false, actorEmail: 'system@nexolive.app' }],
  ];
  actsData.forEach(([id, data]) => {
    batch.set(doc(db, 'activity', id), { ...data, createdAt: ts });
  });

  // Ensure current super admin record exists
  if (auth.currentUser?.uid) {
    batch.set(doc(db, 'admins', auth.currentUser.uid), {
      uid: auth.currentUser.uid,
      email: auth.currentUser.email || BOOTSTRAP_SUPER_ADMIN_EMAIL,
      displayName: auth.currentUser.displayName || 'Super Admin',
      role: 'super_admin',
      active: true,
      createdAt: ts,
      updatedAt: ts,
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}

export function exportToCsv(filename: string, headers: string[], rows: Array<Array<string | number | boolean>>) {
  const escape = (cell: string | number | boolean) => {
    const str = String(cell ?? '');
    return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
  };
  const csv = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
