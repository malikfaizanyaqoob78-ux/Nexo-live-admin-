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
    return snap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      if (path === 'users') return normalizeUserDoc(d.id, raw) as unknown as T;
      if (path === 'gifts') return normalizeGiftDoc(d.id, raw) as unknown as T;
      return { id: d.id, ...raw } as T;
    });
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

function normalizeUserDoc(id: string, raw: Record<string, unknown>): PlatformUser {
  const displayName = String(raw.displayName ?? raw.name ?? raw.username ?? 'User');
  const handle = String(raw.handle ?? raw.username ?? `@${displayName.toLowerCase().replace(/\s+/g, '_')}`);
  const email = String(raw.email ?? '');
  const statusRaw = String(raw.status ?? (raw.banned ? 'banned' : 'active'));
  const status: PlatformUser['status'] =
    statusRaw === 'banned' || statusRaw === 'device_banned' ? statusRaw : 'active';
  return {
    id,
    displayName,
    handle,
    email,
    userCode: String(raw.userCode ?? raw.uid ?? id).slice(0, 24),
    deviceId: String(raw.deviceId ?? '—'),
    level: Number(raw.level ?? 1) || 1,
    coins: Number(raw.coins ?? raw.balance ?? 0) || 0,
    playsToday: Number(raw.playsToday ?? 0) || 0,
    viewsToday: Number(raw.viewsToday ?? 0) || 0,
    status,
    online: Boolean(raw.online ?? raw.isOnline ?? false),
    joinedDate: String(raw.joinedDate ?? '—'),
    avatarColor: String(raw.avatarColor ?? '#a855f7'),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

function normalizeGiftDoc(id: string, raw: Record<string, unknown>): GiftRecord {
  const categoryRaw = String(raw.category ?? 'Special');
  const validCategories: GiftRecord['category'][] = ['Love', 'Luxury', 'Effects', 'Special', 'Classic'];
  const category = validCategories.includes(categoryRaw as GiftRecord['category'])
    ? (categoryRaw as GiftRecord['category'])
    : 'Special';
  const artworkRaw = String(raw.artworkKey ?? 'custom');
  const validArtwork: GiftRecord['artworkKey'][] = ['rose', 'lion', 'jet', 'diamond', 'galaxy', 'crown', 'custom'];
  const artworkKey = validArtwork.includes(artworkRaw as GiftRecord['artworkKey'])
    ? (artworkRaw as GiftRecord['artworkKey'])
    : 'custom';
  return {
    id,
    name: String(raw.name ?? raw.title ?? 'Gift'),
    category,
    coinPrice: Number(raw.coinPrice ?? raw.price ?? raw.coins ?? 0) || 0,
    active: raw.active === undefined ? true : Boolean(raw.active),
    imageUrl: String(raw.imageUrl ?? raw.thumbnail ?? raw.image ?? ''),
    videoUrl: typeof raw.videoUrl === 'string' ? raw.videoUrl : '',
    artworkKey,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

export function subscribeAdminCollections(
  onPatch: (patch: Partial<AdminDataset>) => void,
  onError: (err: unknown) => void
): () => void {
  const unsubs: Array<() => void> = [];

  let reportedPermissionError = false;

  const watchList = <K extends keyof AdminDataset>(
    key: K,
    path: string,
    maxItems = 50
  ) => {
    const q = query(collection(db, path), limit(maxItems));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const rows = snap.docs.map((d) => {
          const raw = d.data() as Record<string, unknown>;
          if (key === 'users') return normalizeUserDoc(d.id, raw);
          if (key === 'gifts') return normalizeGiftDoc(d.id, raw);
          return { id: d.id, ...raw };
        });
        onPatch({ [key]: rows } as unknown as Partial<AdminDataset>);
      },
      (error) => {
        const code = (error as { code?: string })?.code || '';
        if (code === 'permission-denied') {
          if (!reportedPermissionError) {
            reportedPermissionError = true;
            onError(error);
          }
          return;
        }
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
      const code = (error as { code?: string })?.code || '';
      if (code === 'permission-denied') {
        if (!reportedPermissionError) {
          reportedPermissionError = true;
          onError(error);
        }
        return;
      }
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
