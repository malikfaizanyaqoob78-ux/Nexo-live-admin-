import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
} from 'firebase/firestore';
import defaultFirebaseConfig from '../../firebase-applet-config.json';

export const BOOTSTRAP_SUPER_ADMIN_EMAIL = 'malikyaqoobnaiz7@gmail.com';
export const TARGET_PROJECT_ID = 'nexo-live-22916';
const CUSTOM_CONFIG_STORAGE_KEY = 'nexo_custom_firebase_config';

export interface ActiveFirebaseConfig {
  apiKey: string;
  authDomain: string;
  databaseURL?: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
  measurementId?: string;
  firestoreDatabaseId?: string;
  oAuthClientId?: string;
  recaptchaSiteKey?: string;
}

function loadCustomConfig(): ActiveFirebaseConfig | null {
  try {
    const raw = window.localStorage.getItem(CUSTOM_CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveFirebaseConfig>;
    if (
      parsed &&
      typeof parsed.apiKey === 'string' &&
      parsed.apiKey.trim() &&
      typeof parsed.authDomain === 'string' &&
      parsed.authDomain.trim() &&
      typeof parsed.projectId === 'string' &&
      parsed.projectId.trim() &&
      typeof parsed.appId === 'string' &&
      parsed.appId.trim()
    ) {
      return {
        apiKey: parsed.apiKey.trim(),
        authDomain: parsed.authDomain.trim(),
        databaseURL: parsed.databaseURL?.trim() || undefined,
        projectId: parsed.projectId.trim(),
        storageBucket: parsed.storageBucket?.trim() || '',
        messagingSenderId: parsed.messagingSenderId?.trim() || '',
        appId: parsed.appId.trim(),
        measurementId: parsed.measurementId?.trim() || '',
        firestoreDatabaseId: parsed.firestoreDatabaseId?.trim() || '(default)',
      };
    }
  } catch {
    // Ignore corrupted storage
  }
  return null;
}

const customConfig = typeof window !== 'undefined' ? loadCustomConfig() : null;
const firebaseConfig: ActiveFirebaseConfig = customConfig || {
  ...(defaultFirebaseConfig as ActiveFirebaseConfig),
};

export function isUsingCustomFirebaseConfig(): boolean {
  return Boolean(customConfig);
}

export function parseFirebaseConfigInput(
  rawInput: string,
  databaseIdOverride?: string
): ActiveFirebaseConfig {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Please paste your firebaseConfig object first.');
  }

  let parsed: Record<string, unknown> | null = null;

  // Attempt 1: strict JSON
  try {
    const candidate = JSON.parse(trimmed);
    if (candidate && typeof candidate === 'object' && !Array.isArray(candidate)) {
      parsed = candidate as Record<string, unknown>;
    }
  } catch {
    // Fallback to JS snippet key/value extraction (no eval)
  }

  // Attempt 2: extract key: "value" pairs from Firebase Console JS snippet
  if (!parsed) {
    const extracted: Record<string, string> = {};
    const keys = [
      'apiKey',
      'authDomain',
      'databaseURL',
      'projectId',
      'storageBucket',
      'messagingSenderId',
      'appId',
      'measurementId',
      'firestoreDatabaseId',
      'databaseId',
    ];
    for (const key of keys) {
      const re = new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`);
      const match = trimmed.match(re);
      if (match && match[1]) {
        extracted[key] = match[1].trim();
      }
    }
    if (Object.keys(extracted).length > 0) {
      parsed = extracted;
    }
  }

  if (!parsed) {
    throw new Error(
      'Could not read firebaseConfig. Paste either JSON or the const firebaseConfig = { ... }; snippet from Firebase Console.'
    );
  }

  const getStr = (k: string) => (typeof parsed?.[k] === 'string' ? (parsed[k] as string).trim() : '');
  const apiKey = getStr('apiKey');
  const authDomain = getStr('authDomain');
  const projectId = getStr('projectId');
  const appId = getStr('appId');

  const missing: string[] = [];
  if (!apiKey) missing.push('apiKey');
  if (!authDomain) missing.push('authDomain');
  if (!projectId) missing.push('projectId');
  if (!appId) missing.push('appId');

  if (missing.length > 0) {
    throw new Error(`Missing required firebaseConfig field(s): ${missing.join(', ')}.`);
  }

  const dbId =
    (databaseIdOverride || '').trim() ||
    getStr('firestoreDatabaseId') ||
    getStr('databaseId') ||
    '(default)';

  return {
    apiKey,
    authDomain,
    databaseURL: getStr('databaseURL') || undefined,
    projectId,
    storageBucket: getStr('storageBucket'),
    messagingSenderId: getStr('messagingSenderId'),
    appId,
    measurementId: getStr('measurementId'),
    firestoreDatabaseId: dbId,
  };
}

export function saveCustomFirebaseConfig(cfg: ActiveFirebaseConfig): void {
  window.localStorage.setItem(CUSTOM_CONFIG_STORAGE_KEY, JSON.stringify(cfg));
}

export function clearCustomFirebaseConfig(): void {
  window.localStorage.removeItem(CUSTOM_CONFIG_STORAGE_KEY);
}

const app = initializeApp(firebaseConfig);
const configuredDbId = firebaseConfig.firestoreDatabaseId?.trim();
export const db =
  configuredDbId && configuredDbId !== '(default)'
    ? getFirestore(app, configuredDbId)
    : getFirestore(app);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  code?: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errCode = (error as { code?: string })?.code;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    code: errCode,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
    // Ignore permission-denied on /test/connection when rules default-deny it.
  }
}

void testConnection();

export type AdminAccessCheck =
  | { allowed: true; role: 'super_admin' | 'admin' | 'moderator' }
  | { allowed: false; reason: 'unverified_email' | 'not_admin' };

export async function verifyAdminAccess(user: User): Promise<AdminAccessCheck> {
  if (!user.email) {
    return { allowed: false, reason: 'not_admin' };
  }

  const normalizedEmail = user.email.trim().toLowerCase();

  if (normalizedEmail !== BOOTSTRAP_SUPER_ADMIN_EMAIL.toLowerCase()) {
    return { allowed: false, reason: 'not_admin' };
  }

  if (!user.emailVerified) {
    return { allowed: false, reason: 'unverified_email' };
  }

  return { allowed: true, role: 'super_admin' };
}

export async function loginWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function loginWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function triggerVerificationEmail(user: User) {
  return sendEmailVerification(user);
}

export async function triggerPasswordReset(email: string) {
  return sendPasswordResetEmail(auth, email.trim());
}

export async function logoutAdmin() {
  return signOut(auth);
}

export { firebaseConfig };
