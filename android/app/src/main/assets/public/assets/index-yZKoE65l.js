import { i as __toESM, n as __esmMin } from "./rolldown-runtime-CpeHVA2-.js";
import { a as require_react, n as require_jsx_runtime, r as require_client } from "./react-vendor-CP9OLxq6.js";
import { C as onAuthStateChanged, E as signOut, O as initializeApp, T as signInWithPopup, _ as serverTimestamp, a as getDocs, b as GoogleAuthProvider, c as onSnapshot, d as updateDoc, f as writeBatch, h as getFirestore, i as getDocFromServer, l as query, m as collection, n as deleteDoc, p as Ye, r as getDoc, s as limit, t as init_index_esm$4, u as setDoc, v as init_index_esm$2, w as sendEmailVerification, x as getAuth, y as init_index_esm$3 } from "./firebase-vendor-C_M31XVO.js";
import { $ as Plus, $t as CircleAlert, A as init_sliders_vertical, At as init_external_link, B as init_settings, Bt as init_credit_card, C as Square, Ct as FlaskConical, D as Smartphone, Dt as Eye, E as init_sparkles, Et as init_flag, F as ShieldBan, Ft as Database, G as RotateCw, Gt as CloudUpload, H as init_search, Ht as init_copy, I as init_shield_ban, It as init_database, J as init_rotate_ccw, Jt as init_clock, K as init_rotate_cw, Kt as init_cloud_upload, L as ShieldAlert, Lt as Crown, M as init_shopping_bag, Mt as init_download, N as ShieldCheck, Nt as DollarSign, O as init_smartphone, Ot as init_eye, P as init_shield_check, Pt as init_dollar_sign, Q as init_radio, Qt as init_circle_check, R as init_shield_alert, Rt as init_crown, S as init_star, St as init_gem, T as Sparkles, Tt as Flag, U as Save, Ut as Coins, V as Search, Vt as Copy, W as init_save, Wt as init_coins, X as init_refresh_cw, Xt as init_circle_x, Y as RefreshCw, Yt as CircleX, Z as Radio, Zt as CircleCheck, _ as TrendingUp, _t as ImagePlus, a as Wallet, an as Bell, at as MousePointerClick, b as init_trash_2, bt as init_gift, c as init_video, cn as init_ban, ct as init_menu, d as UserX, dn as ArrowUpRight, dt as LogOut, en as init_circle_alert, et as init_plus, f as init_user_x, fn as init_arrow_up_right, ft as init_log_out, g as init_triangle_alert, gn as init_arrow_down_right, gt as init_image, h as TriangleAlert, hn as ArrowDownRight, ht as Image$1, i as init_wrench, in as init_building_2, it as init_pencil, j as ShoppingBag, jt as Download, k as SlidersVertical, kt as ExternalLink, l as Users, ln as BadgeCheck, lt as Maximize2, m as init_user_check, mn as init_arrow_right, mt as init_layout_dashboard, n as init_x, nn as init_check, nt as init_play, o as init_wallet, on as init_bell, ot as init_mouse_pointer_click, p as UserCheck, pn as ArrowRight, pt as LayoutDashboard, q as RotateCcw, qt as Clock, r as Wrench, rn as Building2, rt as Pencil, s as Video, sn as Ban, st as Menu, t as X, tn as Check, tt as Play, u as init_users, un as init_badge_check, ut as init_maximize_2, v as init_trending_up, vt as init_image_plus, w as init_square, wt as init_flask_conical, x as Star, xt as Gem, y as Trash2, yt as Gift, z as Settings, zt as CreditCard } from "./lucide-vendor-PA1S-wXI.js";
import { _ as Tooltip, a as YAxis, b as init_ResponsiveContainer, c as init_XAxis, d as CartesianGrid, f as init_CartesianGrid, g as init_Cell, h as Cell, i as init_PieChart, l as Area, m as init_Pie, n as init_AreaChart, o as init_YAxis, p as Pie, r as PieChart, s as XAxis, t as AreaChart, u as init_Area, v as init_Tooltip, y as ResponsiveContainer } from "./recharts-vendor-L03lC6-s.js";
// \0vite/modulepreload-polyfill.js
function init_modulepreload_polyfill() {
	return (init_modulepreload_polyfill = __esmMin((() => {
		(function polyfill() {
			const relList = document.createElement("link").relList;
			if (relList && relList.supports && relList.supports("modulepreload")) return;
			for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
			new MutationObserver((mutations) => {
				for (const mutation of mutations) {
					if (mutation.type !== "childList") continue;
					for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
				}
			}).observe(document, {
				childList: true,
				subtree: true
			});
			function getFetchOpts(link) {
				const fetchOpts = {};
				if (link.integrity) fetchOpts.integrity = link.integrity;
				if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
				if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
				else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
				else fetchOpts.credentials = "same-origin";
				return fetchOpts;
			}
			function processPreload(link) {
				if (link.ep) return;
				link.ep = true;
				const fetchOpts = getFetchOpts(link);
				fetch(link.href, fetchOpts);
			}
		})();
	})))();
}
// firebase-applet-config.json
var projectId, appId, apiKey, authDomain, databaseURL, firestoreDatabaseId, storageBucket, messagingSenderId, measurementId, firebase_applet_config_default;
function init_firebase_applet_config() {
	return (init_firebase_applet_config = __esmMin((() => {
		projectId = "nexo-live-22916";
		appId = "1:723880267639:web:a9e0c6cfd5b58a22a65b72";
		apiKey = "AIzaSyBjhw_vjPMdOxctWpxEmsInoCfzpZ2-OSY";
		authDomain = "nexo-live-22916.firebaseapp.com";
		databaseURL = "https://nexo-live-22916-default-rtdb.firebaseio.com";
		firestoreDatabaseId = "(default)";
		storageBucket = "nexo-live-22916.firebasestorage.app";
		messagingSenderId = "723880267639";
		measurementId = "G-3LN4TJ2J3K";
		firebase_applet_config_default = {
			projectId,
			appId,
			apiKey,
			authDomain,
			databaseURL,
			firestoreDatabaseId,
			storageBucket,
			messagingSenderId,
			measurementId
		};
	})))();
}
// src/lib/firebase.ts
function loadCustomConfig() {
	try {
		const raw = window.localStorage.getItem(CUSTOM_CONFIG_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed.apiKey === "string" && parsed.apiKey.trim() && typeof parsed.authDomain === "string" && parsed.authDomain.trim() && typeof parsed.projectId === "string" && parsed.projectId.trim() && typeof parsed.appId === "string" && parsed.appId.trim()) return {
			apiKey: parsed.apiKey.trim(),
			authDomain: parsed.authDomain.trim(),
			databaseURL: parsed.databaseURL?.trim() || void 0,
			projectId: parsed.projectId.trim(),
			storageBucket: parsed.storageBucket?.trim() || "",
			messagingSenderId: parsed.messagingSenderId?.trim() || "",
			appId: parsed.appId.trim(),
			measurementId: parsed.measurementId?.trim() || "",
			firestoreDatabaseId: parsed.firestoreDatabaseId?.trim() || "(default)"
		};
	} catch {}
	return null;
}
function isUsingCustomFirebaseConfig() {
	return Boolean(customConfig);
}
function parseFirebaseConfigInput(rawInput, databaseIdOverride) {
	const trimmed = rawInput.trim();
	if (!trimmed) throw new Error("Please paste your firebaseConfig object first.");
	let parsed = null;
	try {
		const candidate = JSON.parse(trimmed);
		if (candidate && typeof candidate === "object" && !Array.isArray(candidate)) parsed = candidate;
	} catch {}
	if (!parsed) {
		const extracted = {};
		for (const key of [
			"apiKey",
			"authDomain",
			"databaseURL",
			"projectId",
			"storageBucket",
			"messagingSenderId",
			"appId",
			"measurementId",
			"firestoreDatabaseId",
			"databaseId"
		]) {
			const re = new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`);
			const match = trimmed.match(re);
			if (match && match[1]) extracted[key] = match[1].trim();
		}
		if (Object.keys(extracted).length > 0) parsed = extracted;
	}
	if (!parsed) throw new Error("Could not read firebaseConfig. Paste either JSON or the const firebaseConfig = { ... }; snippet from Firebase Console.");
	const getStr = (k) => typeof parsed?.[k] === "string" ? parsed[k].trim() : "";
	const apiKey = getStr("apiKey");
	const authDomain = getStr("authDomain");
	const projectId = getStr("projectId");
	const appId = getStr("appId");
	const missing = [];
	if (!apiKey) missing.push("apiKey");
	if (!authDomain) missing.push("authDomain");
	if (!projectId) missing.push("projectId");
	if (!appId) missing.push("appId");
	if (missing.length > 0) throw new Error(`Missing required firebaseConfig field(s): ${missing.join(", ")}.`);
	const dbId = (databaseIdOverride || "").trim() || getStr("firestoreDatabaseId") || getStr("databaseId") || "(default)";
	return {
		apiKey,
		authDomain,
		databaseURL: getStr("databaseURL") || void 0,
		projectId,
		storageBucket: getStr("storageBucket"),
		messagingSenderId: getStr("messagingSenderId"),
		appId,
		measurementId: getStr("measurementId"),
		firestoreDatabaseId: dbId
	};
}
function saveCustomFirebaseConfig(cfg) {
	window.localStorage.setItem(CUSTOM_CONFIG_STORAGE_KEY, JSON.stringify(cfg));
}
function clearCustomFirebaseConfig() {
	window.localStorage.removeItem(CUSTOM_CONFIG_STORAGE_KEY);
}
function handleFirestoreError(error, operationType, path) {
	const errCode = error?.code;
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		code: errCode,
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
async function testConnection() {
	try {
		await getDocFromServer(Ye(db, "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
	}
}
async function verifyAdminAccess(user) {
	if (!user.email) return {
		allowed: false,
		reason: "not_admin"
	};
	if (user.email.trim().toLowerCase() !== "malikyaqoobnaiz7@gmail.com".toLowerCase()) return {
		allowed: false,
		reason: "not_admin"
	};
	if (!user.emailVerified) return {
		allowed: false,
		reason: "unverified_email"
	};
	return {
		allowed: true,
		role: "super_admin"
	};
}
async function loginWithGoogle() {
	return signInWithPopup(auth, googleProvider);
}
async function triggerVerificationEmail(user) {
	return sendEmailVerification(user);
}
async function logoutAdmin() {
	return signOut(auth);
}
var BOOTSTRAP_SUPER_ADMIN_EMAIL, TARGET_PROJECT_ID, CUSTOM_CONFIG_STORAGE_KEY, customConfig, firebaseConfig, app, configuredDbId, db, auth, googleProvider, OperationType;
function init_firebase() {
	return (init_firebase = __esmMin((() => {
		init_index_esm$2();
		init_index_esm$3();
		init_index_esm$4();
		init_firebase_applet_config();
		BOOTSTRAP_SUPER_ADMIN_EMAIL = "malikyaqoobnaiz7@gmail.com";
		TARGET_PROJECT_ID = "nexo-live-22916";
		CUSTOM_CONFIG_STORAGE_KEY = "nexo_custom_firebase_config";
		customConfig = typeof window !== "undefined" ? loadCustomConfig() : null;
		firebaseConfig = customConfig || { ...firebase_applet_config_default };
		app = initializeApp(firebaseConfig);
		configuredDbId = firebaseConfig.firestoreDatabaseId?.trim();
		db = configuredDbId && configuredDbId !== "(default)" ? getFirestore(app, configuredDbId) : getFirestore(app);
		auth = getAuth(app);
		googleProvider = new GoogleAuthProvider();
		googleProvider.setCustomParameters({ prompt: "select_account" });
		OperationType = /* @__PURE__ */ function(OperationType) {
			OperationType["CREATE"] = "create";
			OperationType["UPDATE"] = "update";
			OperationType["DELETE"] = "delete";
			OperationType["LIST"] = "list";
			OperationType["GET"] = "get";
			OperationType["WRITE"] = "write";
			return OperationType;
		}({});
		testConnection();
	})))();
}
function init_firestoreRulesText() {
	return (init_firestoreRulesText = __esmMin((() => {})))();
}
// src/lib/dataService.ts
function makeSafeId(prefix) {
	const rand = Math.random().toString(36).slice(2, 8);
	return `${prefix}-${Date.now()}-${rand}`;
}
function clampStr(val, maxLen) {
	return val.trim().slice(0, maxLen);
}
async function listCollection(path, maxItems = 50) {
	try {
		const q = query(collection(db, path), limit(maxItems));
		return (await getDocs(q)).docs.map((d) => {
			const raw = d.data();
			if (path === "users") return normalizeUserDoc(d.id, raw);
			if (path === "gifts") return normalizeGiftDoc(d.id, raw);
			return {
				id: d.id,
				...raw
			};
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, path);
	}
}
async function fetchAllAdminData() {
	const [users, hosts, agencies, coinSellers, gifts, coinPackages, banners, reports, withdrawRequests, admins, activity] = await Promise.all([
		listCollection("users", 50),
		listCollection("hosts", 50),
		listCollection("agencies", 50),
		listCollection("coinSellers", 50),
		listCollection("gifts", 50),
		listCollection("coinPackages", 30),
		listCollection("banners", 30),
		listCollection("reports", 50),
		listCollection("withdrawRequests", 50),
		listCollection("admins", 30),
		listCollection("activity", 30)
	]);
	let settings = DEFAULT_SETTINGS;
	try {
		const sSnap = await getDoc(Ye(db, "settings", "platform"));
		if (sSnap.exists()) settings = {
			...DEFAULT_SETTINGS,
			...sSnap.data()
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, "settings/platform");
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
		settings
	};
}
function normalizeUserDoc(id, raw) {
	const displayName = String(raw.displayName ?? raw.name ?? raw.username ?? "User");
	const handle = String(raw.handle ?? raw.username ?? `@${displayName.toLowerCase().replace(/\s+/g, "_")}`);
	const email = String(raw.email ?? "");
	const statusRaw = String(raw.status ?? (raw.banned ? "banned" : "active"));
	const status = statusRaw === "banned" || statusRaw === "device_banned" ? statusRaw : "active";
	return {
		id,
		displayName,
		handle,
		email,
		userCode: String(raw.userCode ?? raw.uid ?? id).slice(0, 24),
		deviceId: String(raw.deviceId ?? "—"),
		level: Number(raw.level ?? 1) || 1,
		coins: Number(raw.coins ?? raw.balance ?? 0) || 0,
		playsToday: Number(raw.playsToday ?? 0) || 0,
		viewsToday: Number(raw.viewsToday ?? 0) || 0,
		status,
		online: Boolean(raw.online ?? raw.isOnline ?? false),
		joinedDate: String(raw.joinedDate ?? "—"),
		avatarColor: String(raw.avatarColor ?? "#a855f7"),
		createdAt: raw.createdAt,
		updatedAt: raw.updatedAt
	};
}
function normalizeGiftDoc(id, raw) {
	const categoryRaw = String(raw.category ?? "Special");
	const category = [
		"Love",
		"Luxury",
		"Effects",
		"Special",
		"Classic"
	].includes(categoryRaw) ? categoryRaw : "Special";
	const artworkRaw = String(raw.artworkKey ?? "custom");
	const artworkKey = [
		"rose",
		"lion",
		"jet",
		"diamond",
		"galaxy",
		"crown",
		"custom"
	].includes(artworkRaw) ? artworkRaw : "custom";
	return {
		id,
		name: String(raw.name ?? raw.title ?? "Gift"),
		category,
		coinPrice: Number(raw.coinPrice ?? raw.price ?? raw.coins ?? 0) || 0,
		active: raw.active === void 0 ? true : Boolean(raw.active),
		imageUrl: String(raw.imageUrl ?? raw.thumbnail ?? raw.image ?? ""),
		videoUrl: typeof raw.videoUrl === "string" ? raw.videoUrl : "",
		artworkKey,
		createdAt: raw.createdAt,
		updatedAt: raw.updatedAt
	};
}
function subscribeAdminCollections(onPatch, onError) {
	const unsubs = [];
	let reportedPermissionError = false;
	const watchList = (key, path, maxItems = 50) => {
		const q = query(collection(db, path), limit(maxItems));
		const unsub = onSnapshot(q, (snap) => {
			const rows = snap.docs.map((d) => {
				const raw = d.data();
				if (key === "users") return normalizeUserDoc(d.id, raw);
				if (key === "gifts") return normalizeGiftDoc(d.id, raw);
				return {
					id: d.id,
					...raw
				};
			});
			onPatch({ [key]: rows });
		}, (error) => {
			if ((error?.code || "") === "permission-denied") {
				if (!reportedPermissionError) {
					reportedPermissionError = true;
					onError(error);
				}
				return;
			}
			console.error(`Live sync error on ${path}:`, error);
			onError(error);
		});
		unsubs.push(unsub);
	};
	watchList("users", "users", 50);
	watchList("hosts", "hosts", 50);
	watchList("agencies", "agencies", 50);
	watchList("coinSellers", "coinSellers", 50);
	watchList("gifts", "gifts", 50);
	watchList("coinPackages", "coinPackages", 30);
	watchList("banners", "banners", 30);
	watchList("reports", "reports", 50);
	watchList("withdrawRequests", "withdrawRequests", 50);
	watchList("activity", "activity", 30);
	const settingsUnsub = onSnapshot(Ye(db, "settings", "platform"), (snap) => {
		if (snap.exists()) onPatch({ settings: {
			...DEFAULT_SETTINGS,
			...snap.data()
		} });
		else onPatch({ settings: DEFAULT_SETTINGS });
	}, (error) => {
		if ((error?.code || "") === "permission-denied") {
			if (!reportedPermissionError) {
				reportedPermissionError = true;
				onError(error);
			}
			return;
		}
		console.error("Live sync error on settings/platform:", error);
	});
	unsubs.push(settingsUnsub);
	return () => {
		unsubs.forEach((fn) => fn());
	};
}
async function clearAllFirestoreData() {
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
		handleFirestoreError(error, OperationType.DELETE, "reset_all_collections");
	}
}
async function logAdminActivity(title, description, category) {
	const id = makeSafeId("act");
	const payload = {
		title: clampStr(title, 80),
		description: clampStr(description, 180),
		category,
		read: false,
		actorEmail: clampStr(auth.currentUser?.email || "malikyaqoobnaiz7@gmail.com", 160),
		createdAt: serverTimestamp()
	};
	try {
		await setDoc(Ye(db, "activity", id), payload);
		return {
			id,
			...payload
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, `activity/${id}`);
	}
}
async function createDocumentRecord(collectionName, payload, prefix) {
	const id = makeSafeId(prefix);
	const path = `${collectionName}/${id}`;
	try {
		await setDoc(Ye(db, collectionName, id), {
			...payload,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		return id;
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function updateDocumentRecord(collectionName, id, patch) {
	const path = `${collectionName}/${id}`;
	try {
		await updateDoc(Ye(db, collectionName, id), {
			...patch,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function deleteDocumentRecord(collectionName, id) {
	const path = `${collectionName}/${id}`;
	try {
		await deleteDoc(Ye(db, collectionName, id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function savePlatformSettings(settings) {
	const path = "settings/platform";
	try {
		await setDoc(Ye(db, "settings", "platform"), {
			appName: clampStr(settings.appName, 30) || "NEXO Live",
			adminEmail: clampStr(settings.adminEmail, 160),
			coinRatePerUsd: Math.max(1, Math.min(1e5, Number(settings.coinRatePerUsd) || 100)),
			withdrawMinimumUsd: Math.max(1, Math.min(1e4, Number(settings.withdrawMinimumUsd) || 10)),
			supportEmail: clampStr(settings.supportEmail, 160),
			timezone: clampStr(settings.timezone, 48),
			maintenanceMode: Boolean(settings.maintenanceMode),
			showMaintenanceNotice: Boolean(settings.showMaintenanceNotice),
			maintenanceStart: clampStr(settings.maintenanceStart, 40) || "Immediately",
			updatedBy: clampStr(auth.currentUser?.email || "malikyaqoobnaiz7@gmail.com", 100),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function markAllActivityRead(items) {
	const unread = items.filter((item) => !item.read);
	if (unread.length === 0) return;
	try {
		const batch = writeBatch(db);
		unread.slice(0, 20).forEach((item) => {
			batch.update(Ye(db, "activity", item.id), { read: true });
		});
		await batch.commit();
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, "activity");
	}
}
function exportToCsv(filename, headers, rows) {
	const escape = (cell) => {
		const str = String(cell ?? "");
		return /[",\n]/.test(str) ? `"${str.replace(/"/g, "\"\"")}"` : str;
	};
	const csv = [headers.map(escape).join(","), ...rows.map((r) => r.map(escape).join(","))].join("\n");
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}
var DEFAULT_SETTINGS, RESETTABLE_COLLECTIONS;
function init_dataService() {
	return (init_dataService = __esmMin((() => {
		init_index_esm$4();
		init_firebase();
		DEFAULT_SETTINGS = {
			appName: "NEXO Live",
			adminEmail: BOOTSTRAP_SUPER_ADMIN_EMAIL,
			coinRatePerUsd: 100,
			withdrawMinimumUsd: 10,
			supportEmail: "support@nexolive.app",
			timezone: "UTC +05:00 (PKT)",
			maintenanceMode: false,
			showMaintenanceNotice: true,
			maintenanceStart: "Immediately",
			updatedBy: BOOTSTRAP_SUPER_ADMIN_EMAIL
		};
		RESETTABLE_COLLECTIONS = [
			"users",
			"hosts",
			"agencies",
			"coinSellers",
			"gifts",
			"coinPackages",
			"banners",
			"reports",
			"withdrawRequests",
			"activity"
		];
	})))();
}
// src/components/ErrorBoundary.tsx
var import_react$16, import_jsx_runtime$17, ErrorBoundary;
function init_ErrorBoundary() {
	return (init_ErrorBoundary = __esmMin((() => {
		import_react$16 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_shield_alert(), init_rotate_cw();
		import_jsx_runtime$17 = require_jsx_runtime();
		ErrorBoundary = class extends import_react$16.Component {
			constructor(props) {
				super(props);
				this.state = {
					hasError: false,
					message: ""
				};
			}
			static getDerivedStateFromError(error) {
				return {
					hasError: true,
					message: error?.message || "An unexpected interface error occurred."
				};
			}
			componentDidCatch(error) {
				console.error("ErrorBoundary caught error:", error);
			}
			render() {
				if (!this.state.hasError) return this.props.children;
				let friendly = this.state.message;
				try {
					const parsed = JSON.parse(this.state.message);
					if (parsed && typeof parsed.error === "string") friendly = `${parsed.error}${parsed.path ? ` (${parsed.path})` : ""}`;
				} catch {}
				return /* @__PURE__ */ import_jsx_runtime$17.jsx("div", {
					className: "min-h-screen nexo-canvas flex items-center justify-center p-6",
					children: /* @__PURE__ */ import_jsx_runtime$17.jsxs("div", {
						className: "max-w-md w-full nexo-card rounded-2xl p-8 text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime$17.jsx("div", {
								className: "mx-auto w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300 mb-4",
								children: /* @__PURE__ */ import_jsx_runtime$17.jsx(ShieldAlert, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ import_jsx_runtime$17.jsx("h2", {
								className: "text-xl font-semibold text-white mb-2",
								children: "Something went wrong"
							}),
							/* @__PURE__ */ import_jsx_runtime$17.jsx("p", {
								className: "text-sm text-purple-200/75 mb-6 break-words",
								children: friendly
							}),
							/* @__PURE__ */ import_jsx_runtime$17.jsxs("button", {
								onClick: () => window.location.reload(),
								className: "nexo-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime$17.jsx(RotateCw, { className: "w-4 h-4" }), "Reload Panel"]
							})
						]
					})
				});
			}
		};
	})))();
}
// src/components/LoginView.tsx
function parseAuthError(err) {
	const code = err?.code || "";
	if (code === "auth/popup-closed-by-user") return "Google sign-in popup was closed before completing.";
	if (code === "auth/popup-blocked") return "Popup was blocked by your browser. Please allow popups for this site and try again.";
	if (code === "auth/operation-not-allowed") return "Google sign-in is not enabled in Firebase Console (Authentication > Sign-in method).";
	if (code === "auth/unauthorized-domain") return `Domain "${typeof window !== "undefined" ? window.location.hostname : "this domain"}" is not authorized in Firebase Authentication > Settings > Authorized domains.`;
	if (code === "auth/network-request-failed") return "Network error while connecting to Firebase Authentication.";
	return err instanceof Error ? err.message : "Unable to sign in. Please try again.";
}
function LoginView({ blockedUser, blockedReason, onRecheckVerification }) {
	const [loadingGoogle, setLoadingGoogle] = import_react$15.useState(false);
	const [error, setError] = import_react$15.useState("");
	const [notice, setNotice] = import_react$15.useState("");
	const [rechecking, setRechecking] = import_react$15.useState(false);
	const handleGoogleSignIn = async () => {
		setError("");
		setNotice("");
		setLoadingGoogle(true);
		try {
			await loginWithGoogle();
		} catch (err) {
			setError(parseAuthError(err));
		} finally {
			setLoadingGoogle(false);
		}
	};
	const handleResendVerification = async () => {
		if (!blockedUser) return;
		setError("");
		setNotice("");
		try {
			await triggerVerificationEmail(blockedUser);
			setNotice(`Verification link sent to ${blockedUser.email}. Verify it, then click Check Verification Status.`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not send verification email.");
		}
	};
	const handleCheckStatus = async () => {
		setRechecking(true);
		setError("");
		try {
			await onRecheckVerification();
		} finally {
			setRechecking(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$16.jsx("div", {
		className: "min-h-screen nexo-login-bg flex items-center justify-center p-4",
		children: /* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
			className: "w-full max-w-[400px] rounded-3xl p-8 bg-[#12062a]/85 backdrop-blur-xl border border-purple-400/30 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.75)]",
			children: [/* @__PURE__ */ import_jsx_runtime$16.jsx("div", {
				className: "flex justify-center mb-7",
				children: /* @__PURE__ */ import_jsx_runtime$16.jsx("div", {
					className: "w-28 h-28 rounded-[24px] overflow-hidden shadow-[0_0_40px_-8px_rgba(236,72,153,0.7)] border border-pink-400/30 bg-[#1a0533]",
					children: /* @__PURE__ */ import_jsx_runtime$16.jsx("img", {
						src: NEXO_LOGO_SRC,
						alt: "NEXO Live",
						className: "w-full h-full object-cover scale-[1.19]"
					})
				})
			}), blockedUser ? /* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
				className: "space-y-4 text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime$16.jsx("div", {
						className: "mx-auto w-11 h-11 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300",
						children: /* @__PURE__ */ import_jsx_runtime$16.jsx(CircleAlert, { className: "w-6 h-6" })
					}),
					/* @__PURE__ */ import_jsx_runtime$16.jsx("p", {
						className: "text-sm text-purple-200/85 leading-relaxed",
						children: blockedReason === "unverified_email" ? /* @__PURE__ */ import_jsx_runtime$16.jsxs(import_jsx_runtime$16.Fragment, { children: [
							"Verify ",
							/* @__PURE__ */ import_jsx_runtime$16.jsx("span", {
								className: "text-white font-medium",
								children: blockedUser.email
							}),
							" to enter."
						] }) : /* @__PURE__ */ import_jsx_runtime$16.jsxs(import_jsx_runtime$16.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$16.jsx("span", {
							className: "text-white font-medium",
							children: blockedUser.email
						}), " is not authorized."] })
					}),
					notice && /* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
						className: "rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-3.5 py-2.5 text-xs text-emerald-200 flex items-start gap-2 text-left",
						children: [/* @__PURE__ */ import_jsx_runtime$16.jsx(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$16.jsx("span", { children: notice })]
					}),
					error && /* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
						className: "rounded-xl bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2 text-left",
						children: [/* @__PURE__ */ import_jsx_runtime$16.jsx(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$16.jsx("span", { children: error })]
					}),
					/* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
						className: "space-y-2.5 pt-1",
						children: [blockedReason === "unverified_email" && /* @__PURE__ */ import_jsx_runtime$16.jsxs(import_jsx_runtime$16.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$16.jsx("button", {
							type: "button",
							onClick: handleResendVerification,
							className: "w-full nexo-btn-primary py-2.5 rounded-xl text-sm font-semibold cursor-pointer",
							children: "Send Verification Email"
						}), /* @__PURE__ */ import_jsx_runtime$16.jsxs("button", {
							type: "button",
							onClick: handleCheckStatus,
							disabled: rechecking,
							className: "w-full py-2.5 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/15 border border-purple-400/30 text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ import_jsx_runtime$16.jsx(RefreshCw, { className: `w-4 h-4 ${rechecking ? "animate-spin" : ""}` }), "Check Verification Status"]
						})] }), /* @__PURE__ */ import_jsx_runtime$16.jsxs("button", {
							type: "button",
							onClick: () => void logoutAdmin(),
							className: "w-full py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/15 text-purple-100 flex items-center justify-center gap-2 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime$16.jsx(LogOut, { className: "w-4 h-4" }), "Sign Out"]
						})]
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime$16.jsxs("button", {
					type: "button",
					onClick: handleGoogleSignIn,
					disabled: loadingGoogle,
					className: "w-full h-11 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm flex items-center justify-center gap-3 shadow-lg shadow-black/25 transition-all cursor-pointer disabled:opacity-60",
					children: [/* @__PURE__ */ import_jsx_runtime$16.jsxs("svg", {
						className: "w-4 h-4 shrink-0",
						viewBox: "0 0 24 24",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ import_jsx_runtime$16.jsx("path", {
								fill: "#4285F4",
								d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
							}),
							/* @__PURE__ */ import_jsx_runtime$16.jsx("path", {
								fill: "#34A853",
								d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
							}),
							/* @__PURE__ */ import_jsx_runtime$16.jsx("path", {
								fill: "#FBBC05",
								d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
							}),
							/* @__PURE__ */ import_jsx_runtime$16.jsx("path", {
								fill: "#EA4335",
								d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
							})
						]
					}), loadingGoogle ? "Connecting to Google…" : "Continue with Google"]
				}), error && /* @__PURE__ */ import_jsx_runtime$16.jsxs("div", {
					role: "alert",
					className: "rounded-xl bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$16.jsx(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$16.jsx("span", { children: error })]
				})]
			})]
		})
	});
}
var import_react$15, import_jsx_runtime$16, NEXO_LOGO_SRC;
function init_LoginView() {
	return (init_LoginView = __esmMin((() => {
		import_react$15 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_circle_alert(), init_circle_check(), init_log_out(), init_refresh_cw();
		init_firebase();
		import_jsx_runtime$16 = require_jsx_runtime();
		NEXO_LOGO_SRC = "/assets/aistudio/NEXO_Live______67c03e9d.webp";
	})))();
}
// src/components/SharedUI.tsx
function NexoLogo({ compact = false }) {
	return /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
		className: "flex items-center gap-2.5 select-none",
		children: [/* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
			className: "w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-[0_0_24px_-4px_rgba(236,72,153,0.65)] shrink-0",
			children: /* @__PURE__ */ import_jsx_runtime$15.jsx("svg", {
				viewBox: "0 0 36 36",
				className: "w-6 h-6",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ import_jsx_runtime$15.jsx("path", {
					d: "M7 26V10l10 12V10M20 10l9 16M29 10l-9 16",
					stroke: "#ffffff",
					strokeWidth: "3.2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			})
		}), !compact && /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
			className: "leading-none",
			children: [/* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
				className: "flex items-baseline gap-1 font-display",
				children: [/* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
					className: "text-lg font-bold tracking-wide text-white",
					children: "NEXO"
				}), /* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
					className: "text-sm font-semibold bg-gradient-to-r from-pink-400 to-fuchsia-300 bg-clip-text text-transparent",
					children: "Live"
				})]
			}), /* @__PURE__ */ import_jsx_runtime$15.jsx("p", {
				className: "text-[11px] text-purple-200/60 mt-0.5 whitespace-nowrap",
				children: "Admin Console"
			})]
		})]
	});
}
function AvatarBadge({ name, color = "#a855f7", size = "md" }) {
	const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("");
	return /* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
		className: `${size === "sm" ? "w-7 h-7 text-[11px]" : size === "lg" ? "w-12 h-12 text-base" : "w-9 h-9 text-xs"} rounded-full flex items-center justify-center font-semibold text-white shrink-0 border border-white/15`,
		style: { background: `linear-gradient(135deg, ${color}, #3b1775)` },
		"aria-hidden": "true",
		children: initials || "NL"
	});
}
function KpiCard({ label, value, delta, deltaLabel, icon, tone = "pink" }) {
	const iconBg = {
		pink: "from-pink-500 to-fuchsia-600 shadow-pink-500/35",
		violet: "from-violet-500 to-purple-700 shadow-violet-500/35",
		emerald: "from-emerald-500 to-teal-600 shadow-emerald-500/30",
		gold: "from-amber-400 to-orange-500 shadow-amber-500/30",
		rose: "from-rose-500 to-pink-700 shadow-rose-500/35"
	}[tone];
	const isNegative = delta?.startsWith("-");
	return /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
		className: "nexo-card-kpi rounded-2xl p-5 flex flex-col justify-between gap-4 min-w-0",
		children: [/* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
				className: `w-11 h-11 rounded-xl bg-gradient-to-br ${iconBg} shadow-lg flex items-center justify-center text-white shrink-0`,
				children: icon
			}), /* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
				className: "text-xs font-medium text-purple-200/70 text-right leading-snug",
				children: label
			})]
		}), /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
			className: "text-2xl xl:text-[28px] font-bold font-display text-white tabular-nums tracking-tight truncate",
			children: value
		}), delta && /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
			className: "mt-1.5 flex items-center gap-1.5 text-xs whitespace-nowrap",
			children: [/* @__PURE__ */ import_jsx_runtime$15.jsxs("span", {
				className: `inline-flex items-center gap-0.5 font-semibold tabular-nums ${isNegative ? "text-rose-400" : "text-emerald-400"}`,
				children: [isNegative ? /* @__PURE__ */ import_jsx_runtime$15.jsx(ArrowDownRight, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime$15.jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }), delta]
			}), deltaLabel && /* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
				className: "text-purple-200/55",
				children: deltaLabel
			})]
		})] })]
	});
}
function StatusText({ label, tone }) {
	const cls = {
		success: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
		warning: "bg-amber-500/15 text-amber-300 border-amber-500/30",
		danger: "bg-rose-500/15 text-rose-300 border-rose-500/30",
		info: "bg-violet-500/20 text-violet-200 border-violet-400/30",
		neutral: "bg-slate-500/15 text-slate-300 border-slate-400/25"
	}[tone];
	return /* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
		className: `inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-medium whitespace-nowrap ${cls}`,
		children: label
	});
}
function ToggleSwitch({ checked, onChange, label, disabled = false }) {
	return /* @__PURE__ */ import_jsx_runtime$15.jsx("button", {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		"aria-label": label || "Toggle",
		disabled,
		onClick: () => onChange(!checked),
		className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-50 ${checked ? "bg-gradient-to-r from-pink-500 to-purple-500 border-pink-400/60" : "bg-white/10 border-white/15"}`,
		children: /* @__PURE__ */ import_jsx_runtime$15.jsx("span", { className: `inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-6" : "translate-x-1"}` })
	});
}
function Modal({ open, title, subtitle, onClose, children, wide = false }) {
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": title,
		children: /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
			className: `w-full ${wide ? "max-w-2xl" : "max-w-lg"} nexo-card rounded-2xl shadow-2xl border border-purple-400/25 overflow-hidden`,
			children: [/* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
				className: "flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime$15.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$15.jsx("h3", {
					className: "text-lg font-semibold font-display text-white",
					children: title
				}), subtitle && /* @__PURE__ */ import_jsx_runtime$15.jsx("p", {
					className: "text-xs text-purple-200/65 mt-0.5",
					children: subtitle
				})] }), /* @__PURE__ */ import_jsx_runtime$15.jsx("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close dialog",
					className: "w-8 h-8 rounded-lg bg-white/5 hover:bg-white/15 text-purple-200 flex items-center justify-center transition-colors cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime$15.jsx(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
				className: "p-6 max-h-[80vh] overflow-y-auto",
				children
			})]
		})
	});
}
function EmptyCollectionState({ title, description, primaryLabel, onPrimary }) {
	return /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
		className: "nexo-card rounded-2xl p-10 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
				className: "mx-auto w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-violet-500/25 border border-pink-400/30 flex items-center justify-center text-pink-300 mb-4",
				children: /* @__PURE__ */ import_jsx_runtime$15.jsx(Sparkles, { className: "w-6 h-6" })
			}),
			/* @__PURE__ */ import_jsx_runtime$15.jsx("h3", {
				className: "text-base font-semibold text-white",
				children: title
			}),
			/* @__PURE__ */ import_jsx_runtime$15.jsx("p", {
				className: "text-sm text-purple-200/65 mt-1 max-w-md mx-auto",
				children: description
			}),
			/* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
				className: "mt-5 flex flex-wrap items-center justify-center gap-3",
				children: /* @__PURE__ */ import_jsx_runtime$15.jsx("button", {
					type: "button",
					onClick: onPrimary,
					className: "nexo-btn-primary px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap",
					children: primaryLabel
				})
			})
		]
	});
}
function GiftArtwork({ name, artworkKey, imageUrl }) {
	const [imgFailed, setImgFailed] = import_react$14.useState(false);
	import_react$14.useEffect(() => {
		setImgFailed(false);
	}, [imageUrl, artworkKey]);
	const builtInSrc = imageUrl || "";
	if (builtInSrc && !imgFailed) return /* @__PURE__ */ import_jsx_runtime$15.jsx("img", {
		src: builtInSrc,
		alt: name,
		referrerPolicy: "no-referrer",
		onError: () => setImgFailed(true),
		className: "w-full h-full object-cover"
	});
	if (artworkKey === "diamond") return /* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
		className: "w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.35),#14072c_70%)]",
		children: /* @__PURE__ */ import_jsx_runtime$15.jsxs("svg", {
			viewBox: "0 0 120 120",
			className: "w-24 h-24 drop-shadow-[0_0_24px_rgba(196,181,253,0.6)]",
			children: [
				/* @__PURE__ */ import_jsx_runtime$15.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime$15.jsxs("linearGradient", {
					id: "ringMetal",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "0%",
							stopColor: "#f8fafc"
						}),
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "50%",
							stopColor: "#c4b5fd"
						}),
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "100%",
							stopColor: "#6366f1"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime$15.jsxs("linearGradient", {
					id: "gemFace",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "0%",
							stopColor: "#e0f2fe"
						}),
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "45%",
							stopColor: "#c084fc"
						}),
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "100%",
							stopColor: "#7c3aed"
						})
					]
				})] }),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("circle", {
					cx: "60",
					cy: "70",
					r: "28",
					fill: "none",
					stroke: "url(#ringMetal)",
					strokeWidth: "10"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("polygon", {
					points: "60,16 78,32 68,46 52,46 42,32",
					fill: "url(#gemFace)",
					stroke: "#ffffff",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("polyline", {
					points: "42,32 60,34 78,32",
					fill: "none",
					stroke: "#ffffff",
					strokeWidth: "1",
					opacity: "0.8"
				})
			]
		})
	});
	if (artworkKey === "galaxy") return /* @__PURE__ */ import_jsx_runtime$15.jsx("div", {
		className: "w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.38),#110626_72%)]",
		children: /* @__PURE__ */ import_jsx_runtime$15.jsxs("svg", {
			viewBox: "0 0 120 120",
			className: "w-28 h-28 drop-shadow-[0_0_26px_rgba(236,72,153,0.5)]",
			children: [
				/* @__PURE__ */ import_jsx_runtime$15.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime$15.jsxs("linearGradient", {
					id: "swirl",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "0%",
							stopColor: "#f472b6"
						}),
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "50%",
							stopColor: "#a855f7"
						}),
						/* @__PURE__ */ import_jsx_runtime$15.jsx("stop", {
							offset: "100%",
							stopColor: "#38bdf8"
						})
					]
				}) }),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("ellipse", {
					cx: "60",
					cy: "60",
					rx: "46",
					ry: "20",
					transform: "rotate(-24 60 60)",
					fill: "none",
					stroke: "url(#swirl)",
					strokeWidth: "5",
					opacity: "0.85"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("ellipse", {
					cx: "60",
					cy: "60",
					rx: "34",
					ry: "13",
					transform: "rotate(-24 60 60)",
					fill: "none",
					stroke: "#e9d5ff",
					strokeWidth: "3.2",
					opacity: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("circle", {
					cx: "60",
					cy: "60",
					r: "11",
					fill: "#fde68a",
					opacity: "0.92"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("circle", {
					cx: "28",
					cy: "36",
					r: "2",
					fill: "#f9a8d4"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("circle", {
					cx: "94",
					cy: "40",
					r: "2.2",
					fill: "#bae6fd"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("circle", {
					cx: "88",
					cy: "84",
					r: "1.8",
					fill: "#ffffff"
				}),
				/* @__PURE__ */ import_jsx_runtime$15.jsx("circle", {
					cx: "32",
					cy: "82",
					r: "1.5",
					fill: "#ddd6fe"
				})
			]
		})
	});
	return /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
		className: "w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.28),#160830_75%)] text-pink-200 p-4 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime$15.jsx(Sparkles, { className: "w-10 h-10 mb-2 text-pink-300" }), /* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
			className: "text-xs font-medium",
			children: name
		})]
	});
}
function BannerVisual({ title, subtitle, ctaLabel, theme, imageUrl }) {
	const [imgFailed, setImgFailed] = import_react$14.useState(false);
	const src = imageUrl || "";
	const gradientBg = {
		events: "linear-gradient(115deg, #2e1065 0%, #9333ea 45%, #ec4899 100%)",
		pk_battle: "linear-gradient(115deg, #1e1b4b 0%, #6d28d9 48%, #db2777 100%)",
		rewards: "linear-gradient(115deg, #4c1d95 0%, #be185d 55%, #f59e0b 100%)",
		challenge: "linear-gradient(115deg, #0f172a 0%, #3730a3 55%, #7c3aed 100%)"
	}[theme];
	return /* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
		className: "relative w-full h-40 overflow-hidden rounded-t-xl flex flex-col items-center justify-center text-center px-6",
		style: { background: gradientBg },
		children: [
			src && !imgFailed && /* @__PURE__ */ import_jsx_runtime$15.jsx("img", {
				src,
				alt: title,
				referrerPolicy: "no-referrer",
				onError: () => setImgFailed(true),
				className: "absolute inset-0 w-full h-full object-cover opacity-75"
			}),
			/* @__PURE__ */ import_jsx_runtime$15.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0f0524]/85 via-[#0f0524]/35 to-[#0f0524]/25" }),
			/* @__PURE__ */ import_jsx_runtime$15.jsxs("div", {
				className: "relative z-10",
				children: [
					/* @__PURE__ */ import_jsx_runtime$15.jsx("h4", {
						className: "font-display text-2xl font-bold tracking-tight text-white drop-shadow",
						children: title
					}),
					/* @__PURE__ */ import_jsx_runtime$15.jsx("p", {
						className: "text-[11px] font-medium tracking-wider text-purple-100/90 mt-1",
						children: subtitle
					}),
					/* @__PURE__ */ import_jsx_runtime$15.jsx("span", {
						className: "mt-3 inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/30 text-xs font-semibold text-white backdrop-blur-sm",
						children: ctaLabel
					})
				]
			})
		]
	});
}
var import_react$14, import_jsx_runtime$15;
function init_SharedUI() {
	return (init_SharedUI = __esmMin((() => {
		import_react$14 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_x(), init_arrow_up_right(), init_arrow_down_right(), init_sparkles();
		import_jsx_runtime$15 = require_jsx_runtime();
	})))();
}
// src/components/AdminShell.tsx
function AdminShell({ activeSection, onSelectSection, user, role, globalSearch, onGlobalSearchChange, activity, onMarkAllRead, onRefresh, refreshing, onLogout, pendingCounts, maintenanceMode, children }) {
	const [mobileOpen, setMobileOpen] = import_react$13.useState(false);
	const [notifOpen, setNotifOpen] = import_react$13.useState(false);
	const unreadCount = activity.filter((a) => !a.read).length;
	const meta = SECTION_TITLES[activeSection];
	const getBadgeCount = (id) => {
		if (id === "hosts") return pendingCounts.hosts;
		if (id === "agencies") return pendingCounts.agencies;
		if (id === "reports") return pendingCounts.reports;
		if (id === "withdraw") return pendingCounts.withdraw;
		return 0;
	};
	const sidebarContent = /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
		className: "h-full flex flex-col bg-[#120628]/95 border-r border-purple-400/15",
		children: [
			/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
				className: "px-5 py-5 flex items-center justify-between border-b border-white/[0.06]",
				children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(NexoLogo, {}), /* @__PURE__ */ import_jsx_runtime$14.jsx("button", {
					type: "button",
					onClick: () => setMobileOpen(false),
					"aria-label": "Close sidebar",
					className: "lg:hidden w-8 h-8 rounded-lg bg-white/5 text-purple-200 flex items-center justify-center cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime$14.jsx(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime$14.jsx("nav", {
				className: "flex-1 overflow-y-auto px-3 py-4 space-y-1",
				"aria-label": "Main navigation",
				children: NAV_ITEMS.map((item) => {
					const Icon = item.icon;
					const active = activeSection === item.id;
					const badge = getBadgeCount(item.id);
					return /* @__PURE__ */ import_jsx_runtime$14.jsxs("button", {
						type: "button",
						onClick: () => {
							onSelectSection(item.id);
							setMobileOpen(false);
						},
						className: `w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${active ? "nexo-nav-active text-white" : "text-purple-200/70 hover:text-white hover:bg-white/[0.06]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("span", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(Icon, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$14.jsx("span", {
								className: "truncate",
								children: item.label
							})]
						}), badge > 0 && /* @__PURE__ */ import_jsx_runtime$14.jsx("span", {
							className: `text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${active ? "bg-white/25 text-white" : "bg-pink-500/20 text-pink-300"}`,
							children: badge
						})]
					}, item.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
				className: "p-3.5 space-y-3 border-t border-white/[0.06]",
				children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
					className: "rounded-2xl p-3.5 bg-gradient-to-br from-pink-500/20 via-purple-600/20 to-violet-900/30 border border-pink-400/30",
					children: [
						/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
							className: "flex items-center gap-2 text-xs font-semibold text-white",
							children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(ShieldCheck, { className: "w-4 h-4 text-pink-300 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$14.jsx("span", { children: "Super Admin Access" })]
						}),
						/* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
							className: "text-[11px] text-purple-200/70 mt-1",
							children: maintenanceMode ? "Maintenance mode is enabled" : "Connected to Firestore live"
						}),
						/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
							className: "mt-2.5 flex items-center gap-2 py-1.5 px-2.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-200",
							children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(Radio, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$14.jsx("span", { children: "Real-Time App Sync ON" })]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
					className: "flex items-center gap-2.5 px-1.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime$14.jsx(AvatarBadge, {
							name: user.displayName || user.email || "Admin",
							color: "#ec4899",
							size: "sm"
						}),
						/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
								className: "text-xs font-semibold text-white truncate",
								children: user.displayName || "Super Admin"
							}), /* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
								className: "text-[11px] text-purple-200/60 truncate",
								children: user.email
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$14.jsx("button", {
							type: "button",
							onClick: onLogout,
							title: "Logout",
							"aria-label": "Logout",
							className: "w-8 h-8 rounded-lg hover:bg-rose-500/20 text-purple-200/75 hover:text-rose-300 flex items-center justify-center transition-colors cursor-pointer shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime$14.jsx(LogOut, { className: "w-4 h-4" })
						})
					]
				})]
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
		className: "min-h-screen nexo-canvas flex",
		children: [
			/* @__PURE__ */ import_jsx_runtime$14.jsx("aside", {
				className: "hidden lg:block w-[248px] shrink-0 sticky top-0 h-screen",
				children: sidebarContent
			}),
			mobileOpen && /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
				className: "fixed inset-0 z-50 lg:hidden flex",
				children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("div", {
					className: "fixed inset-0 bg-black/65 backdrop-blur-sm",
					onClick: () => setMobileOpen(false)
				}), /* @__PURE__ */ import_jsx_runtime$14.jsx("aside", {
					className: "relative w-[264px] max-w-[82vw] h-full z-10",
					children: sidebarContent
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
				className: "flex-1 min-w-0 flex flex-col",
				children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("header", {
					className: "sticky top-0 z-30 bg-[#110627]/80 backdrop-blur-xl border-b border-purple-400/15 px-4 sm:px-6 lg:px-8 py-3.5",
					children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
						className: "flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("button", {
								type: "button",
								onClick: () => setMobileOpen(true),
								"aria-label": "Open menu",
								className: "lg:hidden w-9 h-9 rounded-xl bg-white/5 border border-purple-400/20 text-purple-100 flex items-center justify-center cursor-pointer shrink-0",
								children: /* @__PURE__ */ import_jsx_runtime$14.jsx(Menu, { className: "w-4 h-4" })
							}), /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("h1", {
									className: "text-lg sm:text-xl font-bold font-display text-white truncate leading-tight",
									children: meta.title
								}), /* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
									className: "hidden sm:block text-xs text-purple-200/60 truncate mt-0.5",
									children: meta.subtitle
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
							className: "flex items-center gap-2.5 shrink-0",
							children: [
								/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
									className: "relative hidden md:block w-56 lg:w-64",
									children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(Search, { className: "w-4 h-4 text-purple-300/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime$14.jsx("input", {
										type: "search",
										value: globalSearch,
										onChange: (e) => onGlobalSearchChange(e.target.value),
										placeholder: "Search users, hosts, IDs…",
										className: "w-full h-9 pl-9 pr-3 rounded-xl bg-white/[0.05] border border-purple-400/20 focus:border-pink-400/60 focus:outline-none text-xs text-white placeholder:text-purple-300/45 transition-colors"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime$14.jsx("button", {
									type: "button",
									onClick: onRefresh,
									disabled: refreshing,
									"aria-label": "Refresh data",
									title: "Refresh from Firestore",
									className: "w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-purple-100 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50",
									children: /* @__PURE__ */ import_jsx_runtime$14.jsx(RefreshCw, { className: `w-4 h-4 ${refreshing ? "animate-spin" : ""}` })
								}),
								/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
									className: "relative",
									children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("button", {
										type: "button",
										onClick: () => setNotifOpen((prev) => !prev),
										"aria-label": "Notifications",
										className: "relative w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-purple-100 flex items-center justify-center transition-colors cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(Bell, { className: "w-4 h-4" }), unreadCount > 0 && /* @__PURE__ */ import_jsx_runtime$14.jsx("span", {
											className: "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-pink-500 text-[10px] font-bold text-white flex items-center justify-center tabular-nums",
											children: unreadCount
										})]
									}), notifOpen && /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
										className: "absolute right-0 mt-2 w-80 rounded-2xl nexo-card border border-purple-400/30 shadow-2xl overflow-hidden z-40",
										children: [/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
											className: "flex items-center justify-between px-4 py-3 border-b border-white/10",
											children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("span", {
												className: "text-xs font-semibold text-white",
												children: "Notifications"
											}), unreadCount > 0 && /* @__PURE__ */ import_jsx_runtime$14.jsxs("button", {
												type: "button",
												onClick: () => {
													onMarkAllRead();
													setNotifOpen(false);
												},
												className: "inline-flex items-center gap-1 text-[11px] text-pink-300 hover:text-pink-200 cursor-pointer",
												children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(Check, { className: "w-3 h-3" }), "Mark all read"]
											})]
										}), /* @__PURE__ */ import_jsx_runtime$14.jsx("div", {
											className: "max-h-72 overflow-y-auto divide-y divide-white/[0.06]",
											children: activity.length === 0 ? /* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
												className: "p-4 text-xs text-purple-200/60 text-center",
												children: "No recent activity"
											}) : activity.slice(0, 8).map((item) => /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
												className: `px-4 py-3 text-left ${!item.read ? "bg-pink-500/[0.06]" : ""}`,
												children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
													className: "text-xs font-medium text-white",
													children: item.title
												}), /* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
													className: "text-[11px] text-purple-200/65 mt-0.5",
													children: item.description
												})]
											}, item.id))
										})]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
									className: "hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-white/10",
									children: [/* @__PURE__ */ import_jsx_runtime$14.jsx(AvatarBadge, {
										name: user.displayName || user.email || "Admin",
										color: "#a855f7",
										size: "sm"
									}), /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
										className: "leading-tight hidden xl:block",
										children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
											className: "text-xs font-semibold text-white whitespace-nowrap",
											children: user.displayName || "Admin"
										}), /* @__PURE__ */ import_jsx_runtime$14.jsx("p", {
											className: "text-[11px] text-purple-200/60 capitalize whitespace-nowrap",
											children: role.replace("_", " ")
										})]
									})]
								})
							]
						})]
					}), maintenanceMode && /* @__PURE__ */ import_jsx_runtime$14.jsxs("div", {
						className: "mt-3 rounded-xl bg-amber-500/15 border border-amber-400/35 px-3.5 py-2 text-xs text-amber-200 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime$14.jsx("span", { children: "Maintenance Mode is currently ON. Regular users cannot access the app." }), /* @__PURE__ */ import_jsx_runtime$14.jsx("button", {
							type: "button",
							onClick: () => onSelectSection("settings"),
							className: "text-amber-100 underline underline-offset-2 font-medium whitespace-nowrap cursor-pointer",
							children: "Manage"
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime$14.jsx("main", {
					className: "flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto",
					children
				})]
			})
		]
	});
}
var import_react$13, import_jsx_runtime$14, NAV_ITEMS, SECTION_TITLES;
function init_AdminShell() {
	return (init_AdminShell = __esmMin((() => {
		import_react$13 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_layout_dashboard(), init_users(), init_video(), init_building_2(), init_coins(), init_gift(), init_gem(), init_image(), init_flag(), init_wallet(), init_settings(), init_search(), init_bell(), init_log_out(), init_shield_check(), init_menu(), init_x(), init_refresh_cw(), init_check(), init_radio();
		init_SharedUI();
		import_jsx_runtime$14 = require_jsx_runtime();
		NAV_ITEMS = [
			{
				id: "dashboard",
				label: "Dashboard",
				icon: LayoutDashboard
			},
			{
				id: "users",
				label: "Users",
				icon: Users
			},
			{
				id: "hosts",
				label: "Hosts",
				icon: Video
			},
			{
				id: "agencies",
				label: "Agencies",
				icon: Building2
			},
			{
				id: "coinSellers",
				label: "Coin Sellers",
				icon: Coins
			},
			{
				id: "gifts",
				label: "Gifts",
				icon: Gift
			},
			{
				id: "coinPackages",
				label: "Coin Packages",
				icon: Gem
			},
			{
				id: "banners",
				label: "Banners",
				icon: Image$1
			},
			{
				id: "reports",
				label: "Reports",
				icon: Flag
			},
			{
				id: "withdraw",
				label: "Withdraw Requests",
				icon: Wallet
			},
			{
				id: "settings",
				label: "Settings",
				icon: Settings
			}
		];
		SECTION_TITLES = {
			dashboard: {
				title: "Dashboard",
				subtitle: "Welcome back, here's what's happening on NEXO Live today."
			},
			users: {
				title: "Users Management",
				subtitle: "View, search, and manage all registered users on NEXO Live."
			},
			hosts: {
				title: "Hosts",
				subtitle: "Manage, review, and approve live host applications."
			},
			agencies: {
				title: "Agencies",
				subtitle: "Manage and approve agency partners and commissions."
			},
			coinSellers: {
				title: "Coin Sellers",
				subtitle: "Manage, monitor, and supply verified coin sellers."
			},
			gifts: {
				title: "Gifts Management",
				subtitle: "Manage live gifts, pricing, and availability on NEXO Live."
			},
			coinPackages: {
				title: "Coin Packages",
				subtitle: "Manage in-app coin bundles, pricing, and VIP offers."
			},
			banners: {
				title: "Banners",
				subtitle: "Manage promotional banners displayed across NEXO Live."
			},
			reports: {
				title: "Reports",
				subtitle: "Review and act on user reports across live streams and chats."
			},
			withdraw: {
				title: "Withdraw Requests",
				subtitle: "Review, verify KYC documents, and process payouts securely."
			},
			settings: {
				title: "Settings",
				subtitle: "Manage platform configuration, maintenance mode, and admins."
			}
		};
	})))();
}
// src/views/DashboardView.tsx
function DashboardView({ users, hosts, giftsCount, totalRevenueUsd, totalCoinsPool, globalSearch, onNavigate, onOpenAddUser, onAddCoins, onToggleUserBan }) {
	const [range, setRange] = import_react$12.useState("30D");
	const liveHosts = import_react$12.useMemo(() => hosts.filter((h) => h.isLive), [hosts]);
	const offlineHosts = Math.max(0, hosts.length - liveHosts.length);
	const totalWatching = import_react$12.useMemo(() => liveHosts.reduce((sum, h) => sum + (Number(h.watching) || 0), 0), [liveHosts]);
	const filteredUsers = import_react$12.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		return (q ? users.filter((u) => u.displayName.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.userCode.toLowerCase().includes(q)) : users).slice(0, 6);
	}, [users, globalSearch]);
	const chartData = import_react$12.useMemo(() => {
		const pts = {
			"7D": [
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat",
				"Sun"
			],
			"30D": [
				"W1",
				"W2",
				"W3",
				"W4"
			],
			"90D": [
				"M1",
				"M2",
				"M3"
			],
			"12M": [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			]
		}[range];
		return pts.map((label, idx) => ({
			label,
			value: idx === pts.length - 1 ? totalRevenueUsd : 0
		}));
	}, [range, totalRevenueUsd]);
	const hasActivity = liveHosts.length > 0 || offlineHosts > 0;
	const donutData = hasActivity ? [{
		name: "Live Rooms",
		value: liveHosts.length,
		color: "#ec4899"
	}, {
		name: "Offline Hosts",
		value: offlineHosts,
		color: "#4c1d95"
	}].filter((d) => d.value > 0) : [{
		name: "No Data",
		value: 1,
		color: "#2b1457"
	}];
	return /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$13.jsx(KpiCard, {
						label: "Total Users",
						value: users.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$13.jsx(Users, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$13.jsx(KpiCard, {
						label: "Gifts",
						value: giftsCount.toLocaleString(),
						tone: "rose",
						icon: /* @__PURE__ */ import_jsx_runtime$13.jsx(Gift, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$13.jsx(KpiCard, {
						label: "Live Rooms",
						value: liveHosts.length.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$13.jsx(Video, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$13.jsx(KpiCard, {
						label: "Total Revenue",
						value: `$${totalRevenueUsd.toLocaleString()}`,
						tone: "emerald",
						icon: /* @__PURE__ */ import_jsx_runtime$13.jsx(DollarSign, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$13.jsx(KpiCard, {
						label: "Coins in Ecosystem",
						value: totalCoinsPool >= 1e6 ? `${(totalCoinsPool / 1e6).toFixed(2)}M` : totalCoinsPool.toLocaleString(),
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$13.jsx(Coins, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",
				children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("section", {
					className: "lg:col-span-8 nexo-card rounded-2xl p-5 sm:p-6 flex flex-col",
					children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3 mb-5",
						children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("h2", {
							className: "text-base font-semibold font-display text-white",
							children: "Revenue Overview"
						}), /* @__PURE__ */ import_jsx_runtime$13.jsx("p", {
							className: "text-xs text-purple-200/60 mt-0.5",
							children: "Live earnings synced from Firestore"
						})] }), /* @__PURE__ */ import_jsx_runtime$13.jsx("div", {
							className: "flex items-center gap-1 p-1 rounded-xl bg-white/[0.05] border border-purple-400/20",
							children: [
								"7D",
								"30D",
								"90D",
								"12M"
							].map((key) => /* @__PURE__ */ import_jsx_runtime$13.jsx("button", {
								type: "button",
								onClick: () => setRange(key),
								className: `px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${range === key ? "nexo-btn-primary text-white shadow" : "text-purple-200/70 hover:text-white"}`,
								children: key
							}, key))
						})]
					}), /* @__PURE__ */ import_jsx_runtime$13.jsx("div", {
						className: "h-[260px] w-full",
						children: /* @__PURE__ */ import_jsx_runtime$13.jsx(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ import_jsx_runtime$13.jsxs(AreaChart, {
								data: chartData,
								margin: {
									top: 10,
									right: 12,
									left: -12,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ import_jsx_runtime$13.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("linearGradient", {
										id: "nexoRevFill",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [
											/* @__PURE__ */ import_jsx_runtime$13.jsx("stop", {
												offset: "5%",
												stopColor: "#ec4899",
												stopOpacity: .55
											}),
											/* @__PURE__ */ import_jsx_runtime$13.jsx("stop", {
												offset: "55%",
												stopColor: "#9333ea",
												stopOpacity: .22
											}),
											/* @__PURE__ */ import_jsx_runtime$13.jsx("stop", {
												offset: "95%",
												stopColor: "#1d0d3d",
												stopOpacity: 0
											})
										]
									}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("linearGradient", {
										id: "nexoRevStroke",
										x1: "0",
										y1: "0",
										x2: "1",
										y2: "0",
										children: [
											/* @__PURE__ */ import_jsx_runtime$13.jsx("stop", {
												offset: "0%",
												stopColor: "#f472b6"
											}),
											/* @__PURE__ */ import_jsx_runtime$13.jsx("stop", {
												offset: "50%",
												stopColor: "#c084fc"
											}),
											/* @__PURE__ */ import_jsx_runtime$13.jsx("stop", {
												offset: "100%",
												stopColor: "#ec4899"
											})
										]
									})] }),
									/* @__PURE__ */ import_jsx_runtime$13.jsx(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "rgba(168,85,247,0.14)",
										vertical: false
									}),
									/* @__PURE__ */ import_jsx_runtime$13.jsx(XAxis, {
										dataKey: "label",
										axisLine: false,
										tickLine: false,
										tick: {
											fill: "#c4b5fd",
											fontSize: 12
										}
									}),
									/* @__PURE__ */ import_jsx_runtime$13.jsx(YAxis, {
										axisLine: false,
										tickLine: false,
										tick: {
											fill: "#a78bfa",
											fontSize: 12
										},
										domain: [0, totalRevenueUsd > 0 ? "auto" : 100],
										tickFormatter: (v) => v >= 1e3 ? `$${Math.round(v / 1e3)}K` : `$${v}`
									}),
									/* @__PURE__ */ import_jsx_runtime$13.jsx(Tooltip, {
										contentStyle: {
											backgroundColor: "#1b0b38",
											border: "1px solid rgba(236,72,153,0.45)",
											borderRadius: "12px",
											color: "#fff",
											fontSize: "12px"
										},
										formatter: (value) => [`$${Number(value ?? 0).toLocaleString()}`, "Revenue"]
									}),
									/* @__PURE__ */ import_jsx_runtime$13.jsx(Area, {
										type: "monotone",
										dataKey: "value",
										stroke: "url(#nexoRevStroke)",
										strokeWidth: 3,
										fill: "url(#nexoRevFill)",
										activeDot: {
											r: 6,
											fill: "#ec4899",
											stroke: "#fff",
											strokeWidth: 2
										}
									})
								]
							})
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("section", {
					className: "lg:col-span-4 nexo-card rounded-2xl p-5 sm:p-6 flex flex-col",
					children: [
						/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
							className: "flex items-center justify-between gap-2 mb-4",
							children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("h2", {
								className: "text-base font-semibold font-display text-white",
								children: "Live Activity"
							}), /* @__PURE__ */ import_jsx_runtime$13.jsx("p", {
								className: "text-xs text-purple-200/60 mt-0.5",
								children: "Real-time overview"
							})] }), /* @__PURE__ */ import_jsx_runtime$13.jsxs("button", {
								type: "button",
								onClick: () => onNavigate("hosts"),
								className: "inline-flex items-center gap-1 text-xs font-medium text-pink-300 hover:text-pink-200 cursor-pointer whitespace-nowrap",
								children: ["View All", /* @__PURE__ */ import_jsx_runtime$13.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
							className: "flex items-center gap-4 mb-5",
							children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
								className: "relative w-32 h-32 shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ import_jsx_runtime$13.jsx(PieChart, { children: /* @__PURE__ */ import_jsx_runtime$13.jsx(Pie, {
										data: donutData,
										dataKey: "value",
										innerRadius: 38,
										outerRadius: 54,
										strokeWidth: 0,
										paddingAngle: hasActivity ? 3 : 0,
										children: donutData.map((entry) => /* @__PURE__ */ import_jsx_runtime$13.jsx(Cell, { fill: entry.color }, entry.name))
									}) })
								}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
									className: "absolute inset-0 flex flex-col items-center justify-center pointer-events-none",
									children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("span", {
										className: "text-lg font-bold font-display text-white tabular-nums leading-none",
										children: liveHosts.length
									}), /* @__PURE__ */ import_jsx_runtime$13.jsx("span", {
										className: "text-[10px] text-purple-200/65 mt-1",
										children: "Live Now"
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
								className: "space-y-2.5 flex-1 min-w-0 text-xs",
								children: [
									/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("span", {
											className: "flex items-center gap-2 text-purple-200/75 truncate",
											children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-pink-500 shrink-0" }), "Live Rooms"]
										}), /* @__PURE__ */ import_jsx_runtime$13.jsx("span", {
											className: "font-semibold text-white tabular-nums",
											children: liveHosts.length
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("span", {
											className: "flex items-center gap-2 text-purple-200/75 truncate",
											children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-violet-500 shrink-0" }), "Total Hosts"]
										}), /* @__PURE__ */ import_jsx_runtime$13.jsx("span", {
											className: "font-semibold text-white tabular-nums",
											children: hosts.length
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("span", {
											className: "flex items-center gap-2 text-purple-200/75 truncate",
											children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-purple-800 shrink-0" }), "Viewers"]
										}), /* @__PURE__ */ import_jsx_runtime$13.jsx("span", {
											className: "font-semibold text-white tabular-nums",
											children: totalWatching >= 1e3 ? `${(totalWatching / 1e3).toFixed(1)}K` : totalWatching.toLocaleString()
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$13.jsx("div", {
							className: "space-y-2.5 mt-auto",
							children: liveHosts.length === 0 ? /* @__PURE__ */ import_jsx_runtime$13.jsx("p", {
								className: "text-xs text-purple-200/55 py-4 text-center border border-dashed border-purple-400/20 rounded-xl",
								children: "0 hosts live right now"
							}) : liveHosts.slice(0, 3).map((host) => /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
								className: "flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]",
								children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(AvatarBadge, {
										name: host.name,
										color: host.avatarColor,
										size: "sm"
									}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("p", {
											className: "text-xs font-semibold text-white truncate",
											children: [host.name, " is live"]
										}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("p", {
											className: "text-[11px] text-purple-200/60 tabular-nums",
											children: [host.watching.toLocaleString(), " watching"]
										})]
									})]
								}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("span", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-pink-500/20 border border-pink-400/40 text-[10px] font-bold text-pink-300 shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(Radio, { className: "w-3 h-3" }), "LIVE"]
								})]
							}, host.id))
						})
					]
				})]
			}),
			users.length === 0 ? /* @__PURE__ */ import_jsx_runtime$13.jsx(EmptyCollectionState, {
				title: "Everything is at 0 — ready for live data",
				description: "Your Firestore database is clean. Add users, gifts, coin packages, or banners here and they will sync live to your app.",
				primaryLabel: "Add First User",
				onPrimary: onOpenAddUser
			}) : /* @__PURE__ */ import_jsx_runtime$13.jsxs("section", {
				className: "nexo-card rounded-2xl overflow-hidden",
				children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-white/[0.08]",
					children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("h2", {
						className: "text-base font-semibold font-display text-white",
						children: "Recent Users"
					}), /* @__PURE__ */ import_jsx_runtime$13.jsx("p", {
						className: "text-xs text-purple-200/60 mt-0.5",
						children: "Latest registered users synced from Firestore"
					})] }), /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime$13.jsxs("button", {
							type: "button",
							onClick: onOpenAddUser,
							className: "nexo-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
							children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add User"]
						}), /* @__PURE__ */ import_jsx_runtime$13.jsx("button", {
							type: "button",
							onClick: () => onNavigate("users"),
							className: "px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap",
							children: "Manage All"
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime$13.jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime$13.jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime$13.jsxs("tr", {
							className: "text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.06]",
							children: [
								/* @__PURE__ */ import_jsx_runtime$13.jsx("th", {
									className: "py-3 px-5",
									children: "User"
								}),
								/* @__PURE__ */ import_jsx_runtime$13.jsx("th", {
									className: "py-3 px-4",
									children: "Level"
								}),
								/* @__PURE__ */ import_jsx_runtime$13.jsx("th", {
									className: "py-3 px-4",
									children: "Coins"
								}),
								/* @__PURE__ */ import_jsx_runtime$13.jsx("th", {
									className: "py-3 px-4",
									children: "Joined"
								}),
								/* @__PURE__ */ import_jsx_runtime$13.jsx("th", {
									className: "py-3 px-4",
									children: "Status"
								}),
								/* @__PURE__ */ import_jsx_runtime$13.jsx("th", {
									className: "py-3 px-5 text-right",
									children: "Action"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime$13.jsx("tbody", {
							className: "divide-y divide-white/[0.06] text-sm",
							children: filteredUsers.map((user) => {
								const isBanned = user.status !== "active";
								return /* @__PURE__ */ import_jsx_runtime$13.jsxs("tr", {
									className: "hover:bg-white/[0.03] transition-colors",
									children: [
										/* @__PURE__ */ import_jsx_runtime$13.jsx("td", {
											className: "py-3 px-5",
											children: /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
												className: "flex items-center gap-3 min-w-[160px]",
												children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(AvatarBadge, {
													name: user.displayName,
													color: user.avatarColor,
													size: "sm"
												}), /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("p", {
														className: "text-sm font-medium text-white truncate",
														children: user.displayName
													}), /* @__PURE__ */ import_jsx_runtime$13.jsx("p", {
														className: "text-xs text-purple-200/55 truncate",
														children: user.handle
													})]
												})]
											})
										}),
										/* @__PURE__ */ import_jsx_runtime$13.jsx("td", {
											className: "py-3 px-4",
											children: /* @__PURE__ */ import_jsx_runtime$13.jsxs("span", {
												className: "inline-flex items-center px-2 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/30 text-[11px] font-semibold text-violet-200 tabular-nums whitespace-nowrap",
												children: ["LV ", user.level]
											})
										}),
										/* @__PURE__ */ import_jsx_runtime$13.jsx("td", {
											className: "py-3 px-4 font-mono text-xs text-amber-300 tabular-nums whitespace-nowrap",
											children: user.coins.toLocaleString()
										}),
										/* @__PURE__ */ import_jsx_runtime$13.jsx("td", {
											className: "py-3 px-4 text-xs text-purple-200/70 whitespace-nowrap",
											children: user.joinedDate
										}),
										/* @__PURE__ */ import_jsx_runtime$13.jsx("td", {
											className: "py-3 px-4",
											children: /* @__PURE__ */ import_jsx_runtime$13.jsx(StatusText, {
												label: user.status === "device_banned" ? "Device Banned" : user.status === "banned" ? "Banned" : "Active",
												tone: isBanned ? "danger" : "success"
											})
										}),
										/* @__PURE__ */ import_jsx_runtime$13.jsx("td", {
											className: "py-3 px-5",
											children: /* @__PURE__ */ import_jsx_runtime$13.jsxs("div", {
												className: "flex items-center justify-end gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime$13.jsx("button", {
													type: "button",
													onClick: () => onAddCoins(user),
													className: "px-3 py-1.5 rounded-lg bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 text-xs font-medium text-pink-200 cursor-pointer whitespace-nowrap",
													children: "+ Add Coins"
												}), /* @__PURE__ */ import_jsx_runtime$13.jsx("button", {
													type: "button",
													onClick: () => onToggleUserBan(user),
													className: `inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap ${isBanned ? "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200" : "bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/35 text-rose-200"}`,
													children: isBanned ? /* @__PURE__ */ import_jsx_runtime$13.jsxs(import_jsx_runtime$13.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(CircleCheck, { className: "w-3.5 h-3.5" }), "Unban"] }) : /* @__PURE__ */ import_jsx_runtime$13.jsxs(import_jsx_runtime$13.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$13.jsx(Ban, { className: "w-3.5 h-3.5" }), "Ban"] })
												})]
											})
										})
									]
								}, user.id);
							})
						})]
					})
				})]
			})
		]
	});
}
var import_react$12, import_jsx_runtime$13;
function init_DashboardView() {
	return (init_DashboardView = __esmMin((() => {
		import_react$12 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_users(), init_gift(), init_video(), init_dollar_sign(), init_coins(), init_plus(), init_ban(), init_circle_check(), init_arrow_right(), init_radio();
		init_ResponsiveContainer(), init_AreaChart(), init_Area(), init_XAxis(), init_YAxis(), init_CartesianGrid(), init_Tooltip(), init_PieChart(), init_Pie(), init_Cell();
		init_SharedUI();
		import_jsx_runtime$13 = require_jsx_runtime();
	})))();
}
// src/views/UsersView.tsx
function UsersView({ users, globalSearch, onCreateUser, onUpdateUser, onAddCoinsModal }) {
	const [tab, setTab] = import_react$11.useState("all");
	const [localSearch, setLocalSearch] = import_react$11.useState("");
	const [showAdd, setShowAdd] = import_react$11.useState(false);
	const [submitting, setSubmitting] = import_react$11.useState(false);
	const [displayName, setDisplayName] = import_react$11.useState("");
	const [handle, setHandle] = import_react$11.useState("");
	const [email, setEmail] = import_react$11.useState("");
	const [level, setLevel] = import_react$11.useState(5);
	const [coins, setCoins] = import_react$11.useState(5e3);
	const onlineCount = users.filter((u) => u.online && u.status === "active").length;
	const bannedCount = users.filter((u) => u.status === "banned").length;
	const deviceBannedCount = users.filter((u) => u.status === "device_banned").length;
	const filtered = import_react$11.useMemo(() => {
		const q = (localSearch || globalSearch).trim().toLowerCase();
		return users.filter((u) => {
			if (tab !== "all" && u.status !== tab) return false;
			if (!q) return true;
			return u.displayName.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.userCode.toLowerCase().includes(q) || u.deviceId.toLowerCase().includes(q);
		});
	}, [
		users,
		tab,
		localSearch,
		globalSearch
	]);
	const handleAddSubmit = async (e) => {
		e.preventDefault();
		if (!displayName.trim() || !email.trim()) return;
		setSubmitting(true);
		try {
			const code = `NX${Math.floor(1e5 + Math.random() * 899999)}`;
			const dvc = `DVC-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
			const palette = [
				"#ec4899",
				"#a855f7",
				"#8b5cf6",
				"#f43f8e",
				"#6366f1",
				"#10b981"
			];
			await onCreateUser({
				displayName: displayName.trim().slice(0, 60),
				handle: (handle.trim() || `@${displayName.trim().toLowerCase().replace(/\s+/g, "_")}`).slice(0, 40),
				email: email.trim().slice(0, 160),
				userCode: code,
				deviceId: dvc,
				level: Math.max(1, Math.min(500, Number(level) || 1)),
				coins: Math.max(0, Number(coins) || 0),
				playsToday: 0,
				viewsToday: 0,
				status: "active",
				online: true,
				joinedDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
					month: "short",
					day: "numeric",
					year: "numeric"
				}),
				avatarColor: palette[Math.floor(Math.random() * palette.length)]
			});
			setDisplayName("");
			setHandle("");
			setEmail("");
			setLevel(5);
			setCoins(5e3);
			setShowAdd(false);
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$12.jsx(KpiCard, {
						label: "Total Users",
						value: users.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$12.jsx(Users, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$12.jsx(KpiCard, {
						label: "Online Now",
						value: onlineCount.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$12.jsx(Radio, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$12.jsx(KpiCard, {
						label: "Banned IDs",
						value: bannedCount.toLocaleString(),
						tone: "rose",
						icon: /* @__PURE__ */ import_jsx_runtime$12.jsx(UserX, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$12.jsx(KpiCard, {
						label: "Device Banned",
						value: deviceBannedCount.toLocaleString(),
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$12.jsx(Smartphone, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("div", {
					className: "flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20",
					children: [
						["all", "All"],
						["active", "Active"],
						["banned", "Banned"],
						["device_banned", "Device Banned"]
					].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$12.jsx("button", {
						type: "button",
						onClick: () => setTab(id),
						className: `px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
						children: label
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ import_jsx_runtime$12.jsx(Search, { className: "w-3.5 h-3.5 text-purple-300/60 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ import_jsx_runtime$12.jsx("input", {
								type: "search",
								value: localSearch,
								onChange: (e) => setLocalSearch(e.target.value),
								placeholder: "Filter name, email, device…",
								className: "h-9 pl-8 pr-3 rounded-xl bg-white/[0.05] border border-purple-400/20 focus:border-pink-400/60 focus:outline-none text-xs text-white placeholder:text-purple-300/45 w-52"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("button", {
							type: "button",
							onClick: () => exportToCsv("nexo-users.csv", [
								"Name",
								"Handle",
								"Email",
								"User ID",
								"Device ID",
								"Level",
								"Coins",
								"Status"
							], filtered.map((u) => [
								u.displayName,
								u.handle,
								u.email,
								u.userCode,
								u.deviceId,
								u.level,
								u.coins,
								u.status
							])),
							className: "h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap",
							children: [/* @__PURE__ */ import_jsx_runtime$12.jsx(Download, { className: "w-3.5 h-3.5" }), "Export"]
						}),
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("button", {
							type: "button",
							onClick: () => setShowAdd(true),
							className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
							children: [/* @__PURE__ */ import_jsx_runtime$12.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add User"]
						})
					]
				})]
			}),
			users.length === 0 ? /* @__PURE__ */ import_jsx_runtime$12.jsx(EmptyCollectionState, {
				title: "No users recorded yet",
				description: "Create your first NEXO Live user directly in Firestore.",
				primaryLabel: "Add User",
				onPrimary: () => setShowAdd(true)
			}) : /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
				className: "nexo-card rounded-2xl overflow-hidden",
				children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime$12.jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime$12.jsxs("tr", {
							className: "text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]",
							children: [
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-5",
									children: "User"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "Email"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "User ID"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "Device ID"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "Level"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "Coins"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "Views Today"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-3",
									children: "Status"
								}),
								/* @__PURE__ */ import_jsx_runtime$12.jsx("th", {
									className: "py-3.5 px-5 text-right",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime$12.jsxs("tbody", {
							className: "divide-y divide-white/[0.06] text-xs",
							children: [filtered.map((u) => /* @__PURE__ */ import_jsx_runtime$12.jsxs("tr", {
								className: "hover:bg-white/[0.03] transition-colors",
								children: [
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
											className: "flex items-center gap-2.5 min-w-[140px]",
											children: [/* @__PURE__ */ import_jsx_runtime$12.jsx(AvatarBadge, {
												name: u.displayName,
												color: u.avatarColor,
												size: "sm"
											}), /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("p", {
													className: "text-sm font-medium text-white truncate",
													children: u.displayName
												}), /* @__PURE__ */ import_jsx_runtime$12.jsx("p", {
													className: "text-[11px] text-purple-200/55 truncate",
													children: u.handle
												})]
											})]
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3 text-purple-100/80 whitespace-nowrap",
										children: u.email
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3 font-mono text-purple-200/80 whitespace-nowrap",
										children: u.userCode
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3 font-mono text-purple-300/70 whitespace-nowrap",
										children: u.deviceId
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3",
										children: /* @__PURE__ */ import_jsx_runtime$12.jsxs("span", {
											className: "inline-flex px-2 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/30 font-semibold text-violet-200 tabular-nums whitespace-nowrap",
											children: ["LV ", u.level]
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3 font-mono text-amber-300 tabular-nums whitespace-nowrap",
										children: u.coins.toLocaleString()
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3 font-mono text-purple-100 tabular-nums whitespace-nowrap",
										children: u.viewsToday >= 1e3 ? `${(u.viewsToday / 1e3).toFixed(1)}K` : u.viewsToday
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-3",
										children: /* @__PURE__ */ import_jsx_runtime$12.jsx(StatusText, {
											label: u.status === "device_banned" ? "Device Banned" : u.status === "banned" ? "Banned" : "Active",
											tone: u.status === "active" ? "success" : "danger"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
											className: "flex items-center justify-end gap-1.5",
											children: [
												/* @__PURE__ */ import_jsx_runtime$12.jsxs("button", {
													type: "button",
													onClick: () => onAddCoinsModal(u),
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 text-pink-200 font-medium cursor-pointer whitespace-nowrap",
													children: [/* @__PURE__ */ import_jsx_runtime$12.jsx(Coins, { className: "w-3 h-3" }), "Add Coins"]
												}),
												/* @__PURE__ */ import_jsx_runtime$12.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateUser(u.id, { status: u.status === "banned" ? "active" : "banned" }),
													className: `inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer whitespace-nowrap ${u.status === "banned" ? "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200" : "bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/35 text-rose-200"}`,
													children: [u.status === "banned" ? /* @__PURE__ */ import_jsx_runtime$12.jsx(ShieldCheck, { className: "w-3 h-3" }) : /* @__PURE__ */ import_jsx_runtime$12.jsx(Ban, { className: "w-3 h-3" }), u.status === "banned" ? "Unban" : "ID Ban"]
												}),
												/* @__PURE__ */ import_jsx_runtime$12.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateUser(u.id, { status: u.status === "device_banned" ? "active" : "device_banned" }),
													className: `inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer whitespace-nowrap ${u.status === "device_banned" ? "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200" : "bg-white/[0.04] hover:bg-rose-500/20 border-purple-400/25 text-purple-200 hover:text-rose-200"}`,
													children: [/* @__PURE__ */ import_jsx_runtime$12.jsx(Smartphone, { className: "w-3 h-3" }), u.status === "device_banned" ? "Unban Device" : "Device Ban"]
												})
											]
										})
									})
								]
							}, u.id)), filtered.length === 0 && /* @__PURE__ */ import_jsx_runtime$12.jsx("tr", { children: /* @__PURE__ */ import_jsx_runtime$12.jsx("td", {
								colSpan: 9,
								className: "py-10 text-center text-sm text-purple-200/60",
								children: "No users match the active filter."
							}) })]
						})]
					})
				}), /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
					className: "px-5 py-3 border-t border-white/[0.06] text-xs text-purple-200/60",
					children: [
						"Showing ",
						filtered.length,
						" of ",
						users.length,
						" users"
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime$12.jsx(Modal, {
				open: showAdd,
				title: "Add New User",
				subtitle: "Create a new NEXO Live platform user record.",
				onClose: () => setShowAdd(false),
				children: /* @__PURE__ */ import_jsx_runtime$12.jsxs("form", {
					onSubmit: handleAddSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Display Name"
							}), /* @__PURE__ */ import_jsx_runtime$12.jsx("input", {
								required: true,
								value: displayName,
								onChange: (e) => setDisplayName(e.target.value),
								placeholder: "e.g. Zara Khan",
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
							})] }), /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Handle"
							}), /* @__PURE__ */ import_jsx_runtime$12.jsx("input", {
								value: handle,
								onChange: (e) => setHandle(e.target.value),
								placeholder: "@zara.live",
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Email Address"
						}), /* @__PURE__ */ import_jsx_runtime$12.jsx("input", {
							required: true,
							type: "email",
							value: email,
							onChange: (e) => setEmail(e.target.value),
							placeholder: "zara.live@gmail.com",
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Initial Level"
							}), /* @__PURE__ */ import_jsx_runtime$12.jsx("input", {
								type: "number",
								min: 1,
								max: 500,
								value: level,
								onChange: (e) => setLevel(Number(e.target.value)),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:border-pink-400 focus:outline-none"
							})] }), /* @__PURE__ */ import_jsx_runtime$12.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Starting Coins"
							}), /* @__PURE__ */ import_jsx_runtime$12.jsx("input", {
								type: "number",
								min: 0,
								value: coins,
								onChange: (e) => setCoins(Number(e.target.value)),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:border-pink-400 focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$12.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$12.jsx("button", {
								type: "button",
								onClick: () => setShowAdd(false),
								className: "px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-purple-100 cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime$12.jsx("button", {
								type: "submit",
								disabled: submitting,
								className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
								children: submitting ? "Saving…" : "Create User"
							})]
						})
					]
				})
			})
		]
	});
}
var import_react$11, import_jsx_runtime$12;
function init_UsersView() {
	return (init_UsersView = __esmMin((() => {
		import_react$11 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_users(), init_radio(), init_user_x(), init_smartphone(), init_plus(), init_download(), init_coins(), init_ban(), init_shield_check(), init_search();
		init_SharedUI();
		init_dataService();
		import_jsx_runtime$12 = require_jsx_runtime();
	})))();
}
// src/views/HostsView.tsx
function HostsView({ hosts, globalSearch, onCreateHost, onUpdateHost }) {
	const [tab, setTab] = import_react$10.useState("all");
	const [countryFilter, setCountryFilter] = import_react$10.useState("all");
	const [selectedHost, setSelectedHost] = import_react$10.useState(null);
	const [showAdd, setShowAdd] = import_react$10.useState(false);
	const [name, setName] = import_react$10.useState("");
	const [country, setCountry] = import_react$10.useState("Pakistan");
	const [level, setLevel] = import_react$10.useState(1);
	const [earnings, setEarnings] = import_react$10.useState(0);
	const [saving, setSaving] = import_react$10.useState(false);
	const pendingCount = hosts.filter((h) => h.status === "pending").length;
	const liveCount = hosts.filter((h) => h.isLive).length;
	const totalEarnings = hosts.reduce((sum, h) => sum + (Number(h.earnings) || 0), 0);
	const countries = import_react$10.useMemo(() => Array.from(new Set(hosts.map((h) => h.country))).sort(), [hosts]);
	const filtered = import_react$10.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		return hosts.filter((h) => {
			if (tab === "live" && !h.isLive) return false;
			if (tab !== "all" && tab !== "live" && h.status !== tab) return false;
			if (countryFilter !== "all" && h.country !== countryFilter) return false;
			if (!q) return true;
			return h.name.toLowerCase().includes(q) || h.hostCode.toLowerCase().includes(q) || h.country.toLowerCase().includes(q);
		});
	}, [
		hosts,
		tab,
		countryFilter,
		globalSearch
	]);
	const handleAdd = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;
		setSaving(true);
		try {
			await onCreateHost({
				name: name.trim().slice(0, 60),
				hostCode: `HST-${Math.floor(2500 + Math.random() * 7e3)}`,
				country,
				countryFlag: {
					Pakistan: "PK",
					Spain: "ES",
					"United Kingdom": "GB",
					Brazil: "BR",
					UAE: "AE",
					Italy: "IT",
					India: "IN",
					"United States": "US"
				}[country] || "GL",
				level: Math.max(1, Math.min(500, Number(level) || 1)),
				earnings: Math.max(0, Number(earnings) || 0),
				earningsDelta: 0,
				isLive: false,
				watching: 0,
				status: "pending",
				appliedDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", {
					day: "2-digit",
					month: "short",
					year: "numeric"
				}),
				avatarColor: "#ec4899"
			});
			setName("");
			setShowAdd(false);
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$11.jsx(KpiCard, {
						label: "Total Hosts",
						value: hosts.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$11.jsx(Users, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$11.jsx(KpiCard, {
						label: "Pending Approval",
						value: pendingCount.toLocaleString(),
						tone: "emerald",
						icon: /* @__PURE__ */ import_jsx_runtime$11.jsx(ShieldCheck, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$11.jsx(KpiCard, {
						label: "Currently Live",
						value: liveCount.toLocaleString(),
						tone: "rose",
						icon: /* @__PURE__ */ import_jsx_runtime$11.jsx(Radio, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$11.jsx(KpiCard, {
						label: "Total Earnings",
						value: `$${totalEarnings.toLocaleString()}`,
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$11.jsx(DollarSign, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("div", {
					className: "flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20",
					children: [
						["all", "All Hosts"],
						["pending", `Pending (${pendingCount})`],
						["approved", "Approved"],
						["rejected", "Rejected"],
						["live", "Live Now"]
					].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$11.jsx("button", {
						type: "button",
						onClick: () => setTab(id),
						className: `px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
						children: label
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$11.jsxs("select", {
						value: countryFilter,
						onChange: (e) => setCountryFilter(e.target.value),
						"aria-label": "Filter by country",
						className: "h-9 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-xs text-purple-100 focus:outline-none focus:border-pink-400",
						children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("option", {
							value: "all",
							children: "All Countries"
						}), countries.map((c) => /* @__PURE__ */ import_jsx_runtime$11.jsx("option", {
							value: c,
							children: c
						}, c))]
					}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("button", {
						type: "button",
						onClick: () => setShowAdd(true),
						className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime$11.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add Host"]
					})]
				})]
			}),
			hosts.length === 0 ? /* @__PURE__ */ import_jsx_runtime$11.jsx(EmptyCollectionState, {
				title: "No host applications yet",
				description: "Add a live streaming host directly in Firestore.",
				primaryLabel: "Add Host",
				onPrimary: () => setShowAdd(true)
			}) : /* @__PURE__ */ import_jsx_runtime$11.jsx("div", {
				className: "nexo-card rounded-2xl overflow-hidden",
				children: /* @__PURE__ */ import_jsx_runtime$11.jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime$11.jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime$11.jsxs("tr", {
							className: "text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]",
							children: [
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-5",
									children: "Host"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-3",
									children: "Country"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-3",
									children: "Level"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-3",
									children: "Earnings"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-3",
									children: "Live Status"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-3",
									children: "Applied"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-3",
									children: "Status"
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsx("th", {
									className: "py-3.5 px-5 text-right",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime$11.jsx("tbody", {
							className: "divide-y divide-white/[0.06] text-xs",
							children: filtered.map((host) => /* @__PURE__ */ import_jsx_runtime$11.jsxs("tr", {
								className: "hover:bg-white/[0.03] transition-colors",
								children: [
									/* @__PURE__ */ import_jsx_runtime$11.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
											className: "flex items-center gap-3 min-w-[160px]",
											children: [/* @__PURE__ */ import_jsx_runtime$11.jsx(AvatarBadge, {
												name: host.name,
												color: host.avatarColor,
												size: "sm"
											}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("p", {
													className: "text-sm font-medium text-white truncate",
													children: host.name
												}), /* @__PURE__ */ import_jsx_runtime$11.jsx("p", {
													className: "text-[11px] font-mono text-purple-200/55",
													children: host.hostCode
												})]
											})]
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsxs("td", {
										className: "py-3 px-3 text-purple-100 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("span", {
											className: "font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 mr-1.5",
											children: host.countryFlag
										}), host.country]
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsx("td", {
										className: "py-3 px-3",
										children: /* @__PURE__ */ import_jsx_runtime$11.jsxs("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/35 text-amber-200 font-semibold tabular-nums whitespace-nowrap",
											children: [
												/* @__PURE__ */ import_jsx_runtime$11.jsx(Crown, { className: "w-3 h-3" }),
												"LV ",
												host.level
											]
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsxs("td", {
										className: "py-3 px-3 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
											className: "font-mono font-semibold text-white tabular-nums",
											children: ["$", host.earnings.toLocaleString()]
										}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
											className: "text-[11px] text-emerald-400 tabular-nums",
											children: [
												"+",
												host.earningsDelta,
												"%"
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsx("td", {
										className: "py-3 px-3 whitespace-nowrap",
										children: host.isLive ? /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$11.jsxs("span", {
											className: "inline-flex items-center gap-1 text-pink-400 font-semibold",
											children: [/* @__PURE__ */ import_jsx_runtime$11.jsx(Radio, { className: "w-3 h-3" }), "LIVE"]
										}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("p", {
											className: "text-[11px] text-purple-200/60 tabular-nums",
											children: [host.watching.toLocaleString(), " watching"]
										})] }) : /* @__PURE__ */ import_jsx_runtime$11.jsx("span", {
											className: "text-purple-200/50",
											children: "Offline"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsx("td", {
										className: "py-3 px-3 text-purple-200/70 whitespace-nowrap",
										children: host.appliedDate
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsx("td", {
										className: "py-3 px-3",
										children: /* @__PURE__ */ import_jsx_runtime$11.jsx(StatusText, {
											label: host.status === "approved" ? "Approved" : host.status === "rejected" ? "Rejected" : "Pending",
											tone: host.status === "approved" ? "success" : host.status === "rejected" ? "danger" : "warning"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$11.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
											className: "flex items-center justify-end gap-1.5",
											children: [
												/* @__PURE__ */ import_jsx_runtime$11.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateHost(host.id, { status: "approved" }),
													className: "nexo-btn-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap",
													children: [/* @__PURE__ */ import_jsx_runtime$11.jsx(Check, { className: "w-3.5 h-3.5" }), "Approve"]
												}),
												/* @__PURE__ */ import_jsx_runtime$11.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateHost(host.id, {
														status: "rejected",
														isLive: false,
														watching: 0
													}),
													className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 text-xs font-medium cursor-pointer whitespace-nowrap",
													children: [/* @__PURE__ */ import_jsx_runtime$11.jsx(X, { className: "w-3.5 h-3.5" }), "Reject"]
												}),
												/* @__PURE__ */ import_jsx_runtime$11.jsx("button", {
													type: "button",
													onClick: () => setSelectedHost(host),
													"aria-label": `View ${host.name}`,
													className: "w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-purple-400/20 text-purple-200 flex items-center justify-center cursor-pointer",
													children: /* @__PURE__ */ import_jsx_runtime$11.jsx(Eye, { className: "w-3.5 h-3.5" })
												})
											]
										})
									})
								]
							}, host.id))
						})]
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$11.jsx(Modal, {
				open: Boolean(selectedHost),
				title: selectedHost?.name || "Host Details",
				subtitle: selectedHost?.hostCode,
				onClose: () => setSelectedHost(null),
				children: selectedHost && /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime$11.jsx(AvatarBadge, {
								name: selectedHost.name,
								color: selectedHost.avatarColor,
								size: "lg"
							}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("p", {
								className: "text-base font-semibold text-white",
								children: selectedHost.name
							}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("p", {
								className: "text-xs text-purple-200/70",
								children: [
									selectedHost.country,
									" · Level ",
									selectedHost.level,
									" · Applied ",
									selectedHost.appliedDate
								]
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
							className: "grid grid-cols-2 gap-3 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
								className: "rounded-xl bg-white/[0.04] p-3 border border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("p", {
									className: "text-purple-200/60",
									children: "Total Earnings"
								}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("p", {
									className: "text-lg font-bold font-mono text-white mt-0.5 tabular-nums",
									children: ["$", selectedHost.earnings.toLocaleString()]
								})]
							}), /* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
								className: "rounded-xl bg-white/[0.04] p-3 border border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("p", {
									className: "text-purple-200/60",
									children: "Live Viewers"
								}), /* @__PURE__ */ import_jsx_runtime$11.jsx("p", {
									className: "text-lg font-bold font-mono text-white mt-0.5 tabular-nums",
									children: selectedHost.isLive ? selectedHost.watching.toLocaleString() : "Offline"
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("button", {
								type: "button",
								onClick: async () => {
									await onUpdateHost(selectedHost.id, {
										isLive: !selectedHost.isLive,
										watching: 0
									});
									setSelectedHost(null);
								},
								className: "px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white cursor-pointer",
								children: selectedHost.isLive ? "Set Offline" : "Set Live"
							}), /* @__PURE__ */ import_jsx_runtime$11.jsx("button", {
								type: "button",
								onClick: () => setSelectedHost(null),
								className: "nexo-btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer",
								children: "Done"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$11.jsx(Modal, {
				open: showAdd,
				title: "Add New Host",
				onClose: () => setShowAdd(false),
				children: /* @__PURE__ */ import_jsx_runtime$11.jsxs("form", {
					onSubmit: handleAdd,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Host Name"
						}), /* @__PURE__ */ import_jsx_runtime$11.jsx("input", {
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "e.g. Ayesha Malik",
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
							className: "grid grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
									className: "col-span-3 sm:col-span-1",
									children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("label", {
										className: "block text-xs font-medium text-purple-200/80 mb-1.5",
										children: "Country"
									}), /* @__PURE__ */ import_jsx_runtime$11.jsx("select", {
										value: country,
										onChange: (e) => setCountry(e.target.value),
										className: "w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none",
										children: [
											"Pakistan",
											"Spain",
											"United Kingdom",
											"Brazil",
											"UAE",
											"Italy",
											"India",
											"United States"
										].map((c) => /* @__PURE__ */ import_jsx_runtime$11.jsx("option", {
											value: c,
											children: c
										}, c))
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "Level"
								}), /* @__PURE__ */ import_jsx_runtime$11.jsx("input", {
									type: "number",
									min: 1,
									max: 500,
									value: level,
									onChange: (e) => setLevel(Number(e.target.value)),
									className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
								})] }),
								/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "Earnings ($)"
								}), /* @__PURE__ */ import_jsx_runtime$11.jsx("input", {
									type: "number",
									min: 0,
									value: earnings,
									onChange: (e) => setEarnings(Number(e.target.value)),
									className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
								})] })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime$11.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$11.jsx("button", {
								type: "button",
								onClick: () => setShowAdd(false),
								className: "px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime$11.jsx("button", {
								type: "submit",
								disabled: saving,
								className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
								children: saving ? "Saving…" : "Add Host"
							})]
						})
					]
				})
			})
		]
	});
}
var import_react$10, import_jsx_runtime$11;
function init_HostsView() {
	return (init_HostsView = __esmMin((() => {
		import_react$10 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_users(), init_shield_check(), init_radio(), init_dollar_sign(), init_plus(), init_check(), init_x(), init_eye(), init_crown();
		init_SharedUI();
		import_jsx_runtime$11 = require_jsx_runtime();
	})))();
}
// src/views/AgenciesView.tsx
function AgenciesView({ agencies, globalSearch, onCreateAgency, onUpdateAgency }) {
	const [tab, setTab] = import_react$9.useState("all");
	const [showAdd, setShowAdd] = import_react$9.useState(false);
	const [viewing, setViewing] = import_react$9.useState(null);
	const [name, setName] = import_react$9.useState("");
	const [ownerName, setOwnerName] = import_react$9.useState("");
	const [commissionPct, setCommissionPct] = import_react$9.useState(0);
	const [hostsCount, setHostsCount] = import_react$9.useState(0);
	const [saving, setSaving] = import_react$9.useState(false);
	const pendingCount = agencies.filter((a) => a.status === "pending").length;
	const totalHosts = agencies.reduce((sum, a) => sum + (Number(a.hostsCount) || 0), 0);
	const totalEarnings = agencies.reduce((sum, a) => sum + (Number(a.earnings) || 0), 0);
	const filtered = import_react$9.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		return agencies.filter((a) => {
			if (tab !== "all" && a.status !== tab) return false;
			if (!q) return true;
			return a.name.toLowerCase().includes(q) || a.handle.toLowerCase().includes(q) || a.ownerName.toLowerCase().includes(q);
		});
	}, [
		agencies,
		tab,
		globalSearch
	]);
	const handleAdd = async (e) => {
		e.preventDefault();
		if (!name.trim() || !ownerName.trim()) return;
		setSaving(true);
		try {
			const slug = name.trim().toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 24);
			const initials = name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() || "A").join("");
			const colors = [
				"#ec4899",
				"#8b5cf6",
				"#a855f7",
				"#f43f8e",
				"#6366f1"
			];
			await onCreateAgency({
				name: name.trim().slice(0, 60),
				handle: `@${slug || "agency"}`,
				ownerName: ownerName.trim().slice(0, 60),
				hostsCount: Math.max(0, Number(hostsCount) || 0),
				commissionPct: Math.max(0, Math.min(100, Number(commissionPct) || 15)),
				earnings: 0,
				status: "pending",
				verified: false,
				accentColor: colors[Math.floor(Math.random() * colors.length)],
				initials: initials || "AG"
			});
			setName("");
			setOwnerName("");
			setShowAdd(false);
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$10.jsx(KpiCard, {
						label: "Total Agencies",
						value: agencies.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$10.jsx(Building2, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$10.jsx(KpiCard, {
						label: "Pending Approval",
						value: pendingCount.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$10.jsx(Users, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$10.jsx(KpiCard, {
						label: "Total Hosts",
						value: totalHosts.toLocaleString(),
						tone: "emerald",
						icon: /* @__PURE__ */ import_jsx_runtime$10.jsx(Video, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$10.jsx(KpiCard, {
						label: "Total Earnings",
						value: `$${totalEarnings.toLocaleString()}`,
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$10.jsx(DollarSign, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("div", {
					className: "flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20",
					children: [
						["all", "All Agencies"],
						["pending", `Pending (${pendingCount})`],
						["approved", "Approved"],
						["suspended", "Suspended"]
					].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$10.jsx("button", {
						type: "button",
						onClick: () => setTab(id),
						className: `px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
						children: label
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$10.jsxs("button", {
						type: "button",
						onClick: () => exportToCsv("nexo-agencies.csv", [
							"Agency",
							"Handle",
							"Owner",
							"Hosts",
							"Commission %",
							"Earnings USD",
							"Status"
						], filtered.map((a) => [
							a.name,
							a.handle,
							a.ownerName,
							a.hostsCount,
							a.commissionPct,
							a.earnings,
							a.status
						])),
						className: "h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime$10.jsx(Download, { className: "w-3.5 h-3.5" }), "Export"]
					}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("button", {
						type: "button",
						onClick: () => setShowAdd(true),
						className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime$10.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add Agency"]
					})]
				})]
			}),
			agencies.length === 0 ? /* @__PURE__ */ import_jsx_runtime$10.jsx(EmptyCollectionState, {
				title: "No agency partners yet",
				description: "Add a talent agency partner directly in Firestore.",
				primaryLabel: "Add Agency",
				onPrimary: () => setShowAdd(true)
			}) : /* @__PURE__ */ import_jsx_runtime$10.jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
				children: filtered.map((agency) => /* @__PURE__ */ import_jsx_runtime$10.jsxs("article", {
					className: "nexo-card rounded-2xl p-5 flex flex-col gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("div", {
									className: "w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0 border border-white/15",
									style: { background: `linear-gradient(135deg, ${agency.accentColor}, #2e1065)` },
									children: agency.initials
								}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("h3", {
											className: "text-sm font-semibold text-white truncate",
											children: agency.name
										}), agency.verified && /* @__PURE__ */ import_jsx_runtime$10.jsx(BadgeCheck, { className: "w-4 h-4 text-sky-400 shrink-0" })]
									}), /* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
										className: "text-xs text-purple-200/60 truncate",
										children: agency.handle
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime$10.jsx(StatusText, {
								label: agency.status === "approved" ? "Approved" : agency.status === "suspended" ? "Suspended" : "Pending",
								tone: agency.status === "approved" ? "success" : agency.status === "suspended" ? "danger" : "warning"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
							className: "flex items-center gap-2.5 py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/[0.06]",
							children: [/* @__PURE__ */ import_jsx_runtime$10.jsx(AvatarBadge, {
								name: agency.ownerName,
								color: agency.accentColor,
								size: "sm"
							}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-[11px] text-purple-200/55",
									children: "Owner"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-xs font-medium text-white truncate",
									children: agency.ownerName
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
							className: "grid grid-cols-3 gap-2 text-xs",
							children: [
								/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/55",
									children: "Hosts"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-sm font-bold font-mono text-white tabular-nums mt-0.5",
									children: agency.hostsCount
								})] }),
								/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/55",
									children: "Commission"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("p", {
									className: "text-sm font-bold font-mono text-pink-300 tabular-nums mt-0.5",
									children: [agency.commissionPct, "%"]
								})] }),
								/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/55",
									children: "Earnings"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("p", {
									className: "text-sm font-bold font-mono text-white tabular-nums mt-0.5",
									children: ["$", agency.earnings.toLocaleString()]
								})] })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime$10.jsx("div", { children: /* @__PURE__ */ import_jsx_runtime$10.jsx("div", {
							className: "h-1.5 w-full rounded-full bg-white/10 overflow-hidden",
							children: /* @__PURE__ */ import_jsx_runtime$10.jsx("div", {
								className: "h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500",
								style: { width: `${Math.min(100, Math.max(8, agency.commissionPct * 3))}%` }
							})
						}) }),
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
							className: "flex items-center gap-2 mt-auto",
							children: [
								/* @__PURE__ */ import_jsx_runtime$10.jsxs("button", {
									type: "button",
									onClick: () => void onUpdateAgency(agency.id, {
										status: "approved",
										verified: true
									}),
									className: "flex-1 h-9 nexo-btn-primary inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
									children: [/* @__PURE__ */ import_jsx_runtime$10.jsx(Check, { className: "w-3.5 h-3.5" }), "Approve"]
								}),
								/* @__PURE__ */ import_jsx_runtime$10.jsxs("button", {
									type: "button",
									onClick: () => setViewing(agency),
									className: "h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap",
									children: [/* @__PURE__ */ import_jsx_runtime$10.jsx(Eye, { className: "w-3.5 h-3.5" }), "View"]
								}),
								/* @__PURE__ */ import_jsx_runtime$10.jsx("button", {
									type: "button",
									onClick: () => void onUpdateAgency(agency.id, { status: "suspended" }),
									title: "Suspend Agency",
									"aria-label": `Suspend ${agency.name}`,
									className: "h-9 w-9 inline-flex items-center justify-center rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 cursor-pointer shrink-0",
									children: /* @__PURE__ */ import_jsx_runtime$10.jsx(CircleX, { className: "w-4 h-4" })
								})
							]
						})
					]
				}, agency.id))
			}),
			/* @__PURE__ */ import_jsx_runtime$10.jsx(Modal, {
				open: showAdd,
				title: "Add Agency Partner",
				onClose: () => setShowAdd(false),
				children: /* @__PURE__ */ import_jsx_runtime$10.jsxs("form", {
					onSubmit: handleAdd,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Agency Name"
						}), /* @__PURE__ */ import_jsx_runtime$10.jsx("input", {
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "e.g. Velvet Nights",
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Owner Name"
						}), /* @__PURE__ */ import_jsx_runtime$10.jsx("input", {
							required: true,
							value: ownerName,
							onChange: (e) => setOwnerName(e.target.value),
							placeholder: "e.g. Sophia Ramirez",
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Hosts Count"
							}), /* @__PURE__ */ import_jsx_runtime$10.jsx("input", {
								type: "number",
								min: 0,
								value: hostsCount,
								onChange: (e) => setHostsCount(Number(e.target.value)),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
							})] }), /* @__PURE__ */ import_jsx_runtime$10.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Commission (%)"
							}), /* @__PURE__ */ import_jsx_runtime$10.jsx("input", {
								type: "number",
								min: 0,
								max: 100,
								value: commissionPct,
								onChange: (e) => setCommissionPct(Number(e.target.value)),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("button", {
								type: "button",
								onClick: () => setShowAdd(false),
								className: "px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime$10.jsx("button", {
								type: "submit",
								disabled: saving,
								className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
								children: saving ? "Saving…" : "Create Agency"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$10.jsx(Modal, {
				open: Boolean(viewing),
				title: viewing?.name || "Agency",
				subtitle: viewing?.handle,
				onClose: () => setViewing(null),
				children: viewing && /* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
					className: "space-y-4 text-sm",
					children: [/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
						className: "grid grid-cols-2 gap-3 text-xs",
						children: [
							/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
								className: "rounded-xl bg-white/[0.04] p-3 border border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/60",
									children: "Owner"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-white font-semibold mt-0.5",
									children: viewing.ownerName
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
								className: "rounded-xl bg-white/[0.04] p-3 border border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/60",
									children: "Status"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-white font-semibold capitalize mt-0.5",
									children: viewing.status
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
								className: "rounded-xl bg-white/[0.04] p-3 border border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/60",
									children: "Commission"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("p", {
									className: "text-pink-300 font-mono font-bold mt-0.5",
									children: [viewing.commissionPct, "%"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime$10.jsxs("div", {
								className: "rounded-xl bg-white/[0.04] p-3 border border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime$10.jsx("p", {
									className: "text-purple-200/60",
									children: "Total Earnings"
								}), /* @__PURE__ */ import_jsx_runtime$10.jsxs("p", {
									className: "text-white font-mono font-bold mt-0.5",
									children: ["$", viewing.earnings.toLocaleString()]
								})]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime$10.jsx("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ import_jsx_runtime$10.jsx("button", {
							type: "button",
							onClick: () => setViewing(null),
							className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer",
							children: "Close"
						})
					})]
				})
			})
		]
	});
}
var import_react$9, import_jsx_runtime$10;
function init_AgenciesView() {
	return (init_AgenciesView = __esmMin((() => {
		import_react$9 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_building_2(), init_users(), init_video(), init_dollar_sign(), init_plus(), init_download(), init_check(), init_eye(), init_circle_x(), init_badge_check();
		init_SharedUI();
		init_dataService();
		import_jsx_runtime$10 = require_jsx_runtime();
	})))();
}
// src/views/CoinSellersView.tsx
function CoinSellersView({ sellers, globalSearch, onCreateSeller, onUpdateSeller, onAddSellerCoins }) {
	const [tab, setTab] = import_react$8.useState("all");
	const [showAdd, setShowAdd] = import_react$8.useState(false);
	const [name, setName] = import_react$8.useState("");
	const [country, setCountry] = import_react$8.useState("Pakistan");
	const [coinsBalance, setCoinsBalance] = import_react$8.useState(0);
	const [saving, setSaving] = import_react$8.useState(false);
	const activeCount = sellers.filter((s) => s.status === "active").length;
	const bannedCount = sellers.filter((s) => s.status === "banned").length;
	const soldTodayTotal = sellers.reduce((sum, s) => sum + (Number(s.soldToday) || 0), 0);
	const filtered = import_react$8.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		return sellers.filter((s) => {
			if (tab === "top" && s.rating < 4.8) return false;
			if (tab !== "all" && tab !== "top" && s.status !== tab) return false;
			if (!q) return true;
			return s.name.toLowerCase().includes(q) || s.sellerCode.toLowerCase().includes(q) || s.country.toLowerCase().includes(q);
		});
	}, [
		sellers,
		tab,
		globalSearch
	]);
	const handleAdd = async (e) => {
		e.preventDefault();
		if (!name.trim()) return;
		setSaving(true);
		try {
			await onCreateSeller({
				name: name.trim().slice(0, 60),
				sellerCode: `CS-${Math.floor(10300 + Math.random() * 89e3)}`,
				country,
				countryFlag: {
					Pakistan: "PK",
					Spain: "ES",
					"United Kingdom": "GB",
					UAE: "AE",
					"South Korea": "KR",
					"United States": "US",
					Brazil: "BR"
				}[country] || "GL",
				coinsBalance: Math.max(0, Number(coinsBalance) || 0),
				soldToday: 0,
				soldDelta: 0,
				rating: 0,
				reviewsCount: 0,
				verified: true,
				status: "active",
				avatarColor: "#10b981"
			});
			setName("");
			setShowAdd(false);
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$9.jsx(KpiCard, {
						label: "Total Sellers",
						value: sellers.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$9.jsx(Users, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$9.jsx(KpiCard, {
						label: "Active Sellers",
						value: activeCount.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$9.jsx(BadgeCheck, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$9.jsx(KpiCard, {
						label: "Coins Sold Today",
						value: soldTodayTotal.toLocaleString(),
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$9.jsx(Coins, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$9.jsx(KpiCard, {
						label: "Banned Sellers",
						value: bannedCount.toLocaleString(),
						tone: "rose",
						icon: /* @__PURE__ */ import_jsx_runtime$9.jsx(Ban, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("div", {
					className: "flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20",
					children: [
						["all", "All Sellers"],
						["active", "Active"],
						["top", "Top Rated"],
						["pending", "Pending"],
						["banned", "Banned"]
					].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$9.jsx("button", {
						type: "button",
						onClick: () => setTab(id),
						className: `px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
						children: label
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$9.jsxs("button", {
						type: "button",
						onClick: () => exportToCsv("nexo-coin-sellers.csv", [
							"Seller",
							"ID",
							"Country",
							"Balance",
							"Sold Today",
							"Rating",
							"Status"
						], filtered.map((s) => [
							s.name,
							s.sellerCode,
							s.country,
							s.coinsBalance,
							s.soldToday,
							s.rating,
							s.status
						])),
						className: "h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(Download, { className: "w-3.5 h-3.5" }), "Export"]
					}), /* @__PURE__ */ import_jsx_runtime$9.jsxs("button", {
						type: "button",
						onClick: () => setShowAdd(true),
						className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add New Seller"]
					})]
				})]
			}),
			sellers.length === 0 ? /* @__PURE__ */ import_jsx_runtime$9.jsx(EmptyCollectionState, {
				title: "No coin sellers registered",
				description: "Add your first authorized coin reseller directly in Firestore.",
				primaryLabel: "Add Seller",
				onPrimary: () => setShowAdd(true)
			}) : /* @__PURE__ */ import_jsx_runtime$9.jsx("div", {
				className: "nexo-card rounded-2xl overflow-hidden",
				children: /* @__PURE__ */ import_jsx_runtime$9.jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime$9.jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime$9.jsxs("tr", {
							className: "text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]",
							children: [
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-5",
									children: "Seller"
								}),
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-3",
									children: "Country"
								}),
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-3",
									children: "Coins Balance"
								}),
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-3",
									children: "Sold Today"
								}),
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-3",
									children: "Rating"
								}),
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-3",
									children: "Status"
								}),
								/* @__PURE__ */ import_jsx_runtime$9.jsx("th", {
									className: "py-3.5 px-5 text-right",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime$9.jsx("tbody", {
							className: "divide-y divide-white/[0.06] text-xs",
							children: filtered.map((s) => /* @__PURE__ */ import_jsx_runtime$9.jsxs("tr", {
								className: "hover:bg-white/[0.03] transition-colors",
								children: [
									/* @__PURE__ */ import_jsx_runtime$9.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
											className: "flex items-center gap-3 min-w-[160px]",
											children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(AvatarBadge, {
												name: s.name,
												color: s.avatarColor,
												size: "sm"
											}), /* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("p", {
														className: "text-sm font-medium text-white truncate",
														children: s.name
													}), s.verified && /* @__PURE__ */ import_jsx_runtime$9.jsx(BadgeCheck, { className: "w-3.5 h-3.5 text-sky-400 shrink-0" })]
												}), /* @__PURE__ */ import_jsx_runtime$9.jsxs("p", {
													className: "text-[11px] font-mono text-purple-200/55",
													children: ["ID: ", s.sellerCode]
												})]
											})]
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$9.jsxs("td", {
										className: "py-3 px-3 text-purple-100 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("span", {
											className: "font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 mr-1.5",
											children: s.countryFlag
										}), s.country]
									}),
									/* @__PURE__ */ import_jsx_runtime$9.jsx("td", {
										className: "py-3 px-3 font-mono font-semibold text-amber-300 tabular-nums whitespace-nowrap",
										children: s.coinsBalance.toLocaleString()
									}),
									/* @__PURE__ */ import_jsx_runtime$9.jsxs("td", {
										className: "py-3 px-3 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("div", {
											className: "font-mono text-white tabular-nums",
											children: s.soldToday.toLocaleString()
										}), /* @__PURE__ */ import_jsx_runtime$9.jsx("div", {
											className: `text-[11px] tabular-nums ${s.soldDelta < 0 ? "text-rose-400" : "text-emerald-400"}`,
											children: s.soldDelta >= 0 ? `+${s.soldDelta}%` : `${s.soldDelta}%`
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$9.jsxs("td", {
										className: "py-3 px-3 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime$9.jsxs("span", {
											className: "inline-flex items-center gap-1 text-amber-300 font-semibold tabular-nums",
											children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }), s.rating.toFixed(1)]
										}), /* @__PURE__ */ import_jsx_runtime$9.jsxs("span", {
											className: "text-purple-200/50 ml-1",
											children: [
												"(",
												s.reviewsCount,
												")"
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$9.jsx("td", {
										className: "py-3 px-3",
										children: /* @__PURE__ */ import_jsx_runtime$9.jsx(StatusText, {
											label: s.status === "active" ? "Active" : s.status === "pending" ? "Pending" : "Banned",
											tone: s.status === "active" ? "success" : s.status === "pending" ? "warning" : "danger"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$9.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
											className: "flex items-center justify-end gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime$9.jsxs("button", {
												type: "button",
												onClick: () => onAddSellerCoins(s),
												className: "nexo-btn-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap",
												children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(Plus, { className: "w-3 h-3" }), "Add Coins"]
											}), /* @__PURE__ */ import_jsx_runtime$9.jsx("button", {
												type: "button",
												onClick: () => void onUpdateSeller(s.id, { status: s.status === "banned" ? "active" : "banned" }),
												className: `inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap ${s.status === "banned" ? "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200" : "bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/35 text-rose-200"}`,
												children: s.status === "banned" ? /* @__PURE__ */ import_jsx_runtime$9.jsxs(import_jsx_runtime$9.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(CircleCheck, { className: "w-3.5 h-3.5" }), "Unban"] }) : /* @__PURE__ */ import_jsx_runtime$9.jsxs(import_jsx_runtime$9.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$9.jsx(Ban, { className: "w-3.5 h-3.5" }), "Ban"] })
											})]
										})
									})
								]
							}, s.id))
						})]
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$9.jsx(Modal, {
				open: showAdd,
				title: "Add Coin Seller",
				onClose: () => setShowAdd(false),
				children: /* @__PURE__ */ import_jsx_runtime$9.jsxs("form", {
					onSubmit: handleAdd,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Seller Name"
						}), /* @__PURE__ */ import_jsx_runtime$9.jsx("input", {
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "e.g. Arham Khan",
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Country"
							}), /* @__PURE__ */ import_jsx_runtime$9.jsx("select", {
								value: country,
								onChange: (e) => setCountry(e.target.value),
								className: "w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:outline-none",
								children: [
									"Pakistan",
									"Spain",
									"United Kingdom",
									"UAE",
									"South Korea",
									"United States",
									"Brazil"
								].map((c) => /* @__PURE__ */ import_jsx_runtime$9.jsx("option", {
									value: c,
									children: c
								}, c))
							})] }), /* @__PURE__ */ import_jsx_runtime$9.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Starting Coins"
							}), /* @__PURE__ */ import_jsx_runtime$9.jsx("input", {
								type: "number",
								min: 0,
								value: coinsBalance,
								onChange: (e) => setCoinsBalance(Number(e.target.value)),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$9.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$9.jsx("button", {
								type: "button",
								onClick: () => setShowAdd(false),
								className: "px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime$9.jsx("button", {
								type: "submit",
								disabled: saving,
								className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
								children: saving ? "Saving…" : "Add Seller"
							})]
						})
					]
				})
			})
		]
	});
}
var import_react$8, import_jsx_runtime$9;
function init_CoinSellersView() {
	return (init_CoinSellersView = __esmMin((() => {
		import_react$8 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_users(), init_badge_check(), init_coins(), init_ban(), init_plus(), init_download(), init_star(), init_circle_check();
		init_SharedUI();
		init_dataService();
		import_jsx_runtime$9 = require_jsx_runtime();
	})))();
}
// src/views/GiftsView.tsx
function formatExactError(err) {
	const raw = err instanceof Error ? err.message : String(err ?? "Unknown error");
	try {
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed.error === "string") {
			const codePart = parsed.code ? `[${parsed.code}] ` : "";
			const pathPart = parsed.path ? ` | path: ${parsed.path}` : "";
			const email = parsed.authInfo?.email ?? "signed-out";
			const verified = String(parsed.authInfo?.emailVerified ?? false);
			return `${codePart}${parsed.error}${pathPart} | user: ${email} (verified: ${verified})`;
		}
	} catch {}
	return raw;
}
function approxKbFromBase64(dataUrl) {
	const commaIdx = dataUrl.indexOf(",");
	return ((commaIdx >= 0 ? dataUrl.length - commaIdx - 1 : dataUrl.length) * .75 / 1024).toFixed(1);
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result || ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error(`Could not read file "${file.name}".`));
		reader.readAsDataURL(file);
	});
}
async function compressThumbnailToBase64(file) {
	if (!file.type.startsWith("image/")) throw new Error(`Invalid thumbnail file type "${file.type || "unknown"}". Select PNG, JPG, WEBP, or GIF.`);
	if (file.type === "image/gif") {
		if (file.size > 92160) throw new Error(`GIF is ${(file.size / 1024).toFixed(0)} KB. Keep GIFs under 90 KB or choose PNG/JPG/WEBP for auto-compression.`);
		const gifData = await readFileAsDataUrl(file);
		if (gifData.length > MAX_THUMB_CHARS) throw new Error("GIF base64 exceeds 120 KB limit. Please choose a smaller file.");
		return gifData;
	}
	const rawDataUrl = await readFileAsDataUrl(file);
	const img = await new Promise((resolve, reject) => {
		const el = new Image();
		el.onload = () => resolve(el);
		el.onerror = () => reject(/* @__PURE__ */ new Error("Could not decode selected thumbnail image. Try PNG or JPG."));
		el.src = rawDataUrl;
	});
	const render = (maxDim, quality, mime, fillDark) => {
		const scale = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
		const width = Math.max(1, Math.round(img.width * scale));
		const height = Math.max(1, Math.round(img.height * scale));
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Canvas compression is unavailable in this browser.");
		if (fillDark) {
			ctx.fillStyle = "#180a33";
			ctx.fillRect(0, 0, width, height);
		}
		ctx.drawImage(img, 0, 0, width, height);
		return canvas.toDataURL(mime, quality);
	};
	let out = render(160, .72, "image/webp", false);
	if (!out.startsWith("data:image/webp") || out.length > MAX_THUMB_CHARS) out = render(160, .68, "image/jpeg", true);
	if (out.length > MAX_THUMB_CHARS) out = render(128, .6, "image/jpeg", true);
	if (out.length > MAX_THUMB_CHARS) out = render(96, .5, "image/jpeg", true);
	if (out.length > MAX_THUMB_CHARS) throw new Error(`Compressed thumbnail is still ${approxKbFromBase64(out)} KB. Choose a simpler or smaller image.`);
	return out;
}
function pickSupportedVideoMime(includeAudio = true) {
	if (typeof MediaRecorder === "undefined") return "";
	const candidates = includeAudio ? [
		"video/webm;codecs=vp9,opus",
		"video/webm;codecs=vp8,opus",
		"video/mp4;codecs=avc1.42E01E,mp4a.40.2",
		"video/webm;codecs=vp9",
		"video/webm;codecs=vp8",
		"video/webm",
		"video/mp4"
	] : [
		"video/webm;codecs=vp9",
		"video/webm;codecs=vp8",
		"video/webm",
		"video/mp4"
	];
	for (const mime of candidates) try {
		if (MediaRecorder.isTypeSupported(mime)) return mime;
	} catch {}
	return "";
}
function getAudioContextConstructor() {
	if (typeof window === "undefined") return null;
	const win = window;
	return window.AudioContext || win.webkitAudioContext || null;
}
function blobToDataUrl(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result || ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not convert compressed video to base64."));
		reader.readAsDataURL(blob);
	});
}
function formatSize(bytes) {
	if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
	return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
async function runVideoCompressionPass(objectUrl, mimeType, pass, passIndex, totalPasses, onProgress) {
	const video = document.createElement("video");
	video.muted = false;
	video.volume = 1;
	video.playsInline = true;
	video.preload = "auto";
	video.src = objectUrl;
	let videoStream = null;
	let combinedStream = null;
	let audioCtx = null;
	let audioDest = null;
	let audioSource = null;
	let rafId = null;
	let timerId = null;
	try {
		await new Promise((resolve, reject) => {
			const onLoaded = () => {
				cleanup();
				resolve();
			};
			const onErr = () => {
				cleanup();
				reject(/* @__PURE__ */ new Error("Could not decode this video format. Try MP4 (H.264) or WEBM."));
			};
			const cleanup = () => {
				video.removeEventListener("loadedmetadata", onLoaded);
				video.removeEventListener("error", onErr);
			};
			video.addEventListener("loadedmetadata", onLoaded);
			video.addEventListener("error", onErr);
			video.load();
		});
		const srcW = Math.max(1, video.videoWidth || 320);
		const srcH = Math.max(1, video.videoHeight || 240);
		const scale = Math.min(1, pass.maxDim / Math.max(srcW, srcH));
		const outW = Math.max(2, Math.round(srcW * scale / 2) * 2);
		const outH = Math.max(2, Math.round(srcH * scale / 2) * 2);
		const rawDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : pass.maxDurationSec;
		const effectiveDuration = Math.max(.5, Math.min(rawDuration, pass.maxDurationSec));
		const canvas = document.createElement("canvas");
		canvas.width = outW;
		canvas.height = outH;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Canvas video compression is unavailable in this browser.");
		const captureFn = canvas.captureStream;
		if (typeof captureFn !== "function") throw new Error("This browser does not support video capture compression. Try Chrome or Edge.");
		videoStream = captureFn.call(canvas, pass.fps);
		const tracks = [...videoStream.getVideoTracks()];
		let hasAudioTrack = false;
		const AudioCtx = getAudioContextConstructor();
		if (AudioCtx && pass.audioBitsPerSecond > 0) try {
			audioCtx = new AudioCtx();
			if (audioCtx.state === "suspended") await audioCtx.resume().catch(() => {});
			audioSource = audioCtx.createMediaElementSource(video);
			audioDest = audioCtx.createMediaStreamDestination();
			audioSource.connect(audioDest);
			const audioTracks = audioDest.stream.getAudioTracks();
			if (audioTracks.length > 0) {
				tracks.push(...audioTracks);
				hasAudioTrack = true;
			}
		} catch {
			video.muted = true;
			hasAudioTrack = false;
			if (audioCtx) {
				await audioCtx.close().catch(() => {});
				audioCtx = null;
			}
			audioSource = null;
			audioDest = null;
		}
		else video.muted = true;
		combinedStream = new MediaStream(tracks);
		const createRecorder = (stream, preferAudio) => {
			const candidateMimes = [
				mimeType,
				pickSupportedVideoMime(preferAudio),
				pickSupportedVideoMime(false),
				""
			].filter((m, idx, arr) => arr.indexOf(m) === idx);
			let lastErr = null;
			for (const candidate of candidateMimes) {
				const opts = { videoBitsPerSecond: pass.videoBitsPerSecond };
				if (preferAudio && pass.audioBitsPerSecond > 0) opts.audioBitsPerSecond = pass.audioBitsPerSecond;
				if (candidate) opts.mimeType = candidate;
				try {
					return new MediaRecorder(stream, opts);
				} catch (err) {
					lastErr = err;
				}
			}
			throw lastErr instanceof Error ? lastErr : /* @__PURE__ */ new Error("MediaRecorder could not start for this video.");
		};
		const recorder = createRecorder(combinedStream, hasAudioTrack);
		const chunks = [];
		const donePromise = new Promise((resolve, reject) => {
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) chunks.push(ev.data);
			};
			recorder.onerror = () => reject(/* @__PURE__ */ new Error("Video compression failed during recording."));
			recorder.onstop = () => {
				const finalType = (recorder.mimeType || mimeType || "video/webm").split(";")[0] || "video/webm";
				resolve(new Blob(chunks, { type: finalType }));
			};
		});
		video.currentTime = 0;
		await new Promise((resolve) => {
			const onSeeked = () => {
				video.removeEventListener("seeked", onSeeked);
				resolve();
			};
			video.addEventListener("seeked", onSeeked);
			window.setTimeout(resolve, 250);
		});
		ctx.drawImage(video, 0, 0, outW, outH);
		recorder.start(100);
		onProgress(5, `Compressing… pass ${passIndex + 1}/${totalPasses}`);
		try {
			await video.play();
		} catch {
			video.muted = true;
			await video.play().catch(() => {
				throw new Error("Browser blocked video playback for compression. Please click Upload Video again.");
			});
		}
		let stopped = false;
		const stopRecording = () => {
			if (stopped) return;
			stopped = true;
			if (rafId !== null) window.cancelAnimationFrame(rafId);
			if (timerId !== null) window.clearTimeout(timerId);
			try {
				video.pause();
			} catch {}
			if (recorder.state !== "inactive") recorder.stop();
		};
		const drawTick = () => {
			if (stopped) return;
			ctx.drawImage(video, 0, 0, outW, outH);
			const ratio = Math.min(1, video.currentTime / effectiveDuration);
			const pct = Math.min(96, Math.max(5, Math.round(ratio * 100)));
			onProgress(pct, `Compressing… ${pct}% (pass ${passIndex + 1}/${totalPasses})`);
			if (video.ended || video.currentTime >= effectiveDuration) {
				stopRecording();
				return;
			}
			rafId = window.requestAnimationFrame(drawTick);
		};
		rafId = window.requestAnimationFrame(drawTick);
		timerId = window.setTimeout(stopRecording, Math.ceil(effectiveDuration * 1e3) + 1500);
		const blob = await donePromise;
		onProgress(98, `Finishing… pass ${passIndex + 1}/${totalPasses}`);
		return blob;
	} finally {
		if (rafId !== null) window.cancelAnimationFrame(rafId);
		if (timerId !== null) window.clearTimeout(timerId);
		if (combinedStream) combinedStream.getTracks().forEach((t) => t.stop());
		if (videoStream) videoStream.getTracks().forEach((t) => t.stop());
		if (audioDest) audioDest.stream.getTracks().forEach((t) => t.stop());
		if (audioSource) try {
			audioSource.disconnect();
		} catch {}
		if (audioCtx) audioCtx.close().catch(() => {});
		video.pause();
		video.removeAttribute("src");
		video.load();
	}
}
async function compressVideoToBase64(file, maxBase64Chars, onProgress) {
	if (!file.type.startsWith("video/")) throw new Error(`Invalid video file type "${file.type || "unknown"}". Select MP4, WEBM, or MOV.`);
	if (file.size > MAX_INPUT_VIDEO_BYTES) throw new Error(`Video file is ${formatSize(file.size)}. Please choose a video up to 15 MB.`);
	const maxRawBytes = Math.floor(maxBase64Chars * .72);
	if (file.size <= maxRawBytes) {
		onProgress(70, "Preparing video…");
		const dataUrl = await readFileAsDataUrl(file);
		if (dataUrl.length <= maxBase64Chars) {
			onProgress(100, "Ready");
			return {
				dataUrl,
				originalBytes: file.size,
				compressedBytes: file.size
			};
		}
	}
	const mimeType = pickSupportedVideoMime(true);
	if (!mimeType && typeof MediaRecorder === "undefined") throw new Error("Automatic video compression is not supported in this browser. Please use Chrome, Edge, or Firefox.");
	const objectUrl = URL.createObjectURL(file);
	try {
		const budgetBits = Math.max(12e4, maxRawBytes * 8);
		const passes = [
			{
				maxDim: 360,
				fps: 20,
				maxDurationSec: 8,
				audioBitsPerSecond: 32e3,
				videoBitsPerSecond: Math.max(8e4, Math.min(34e4, Math.round(budgetBits / 8.5) - 32e3))
			},
			{
				maxDim: 280,
				fps: 15,
				maxDurationSec: 6,
				audioBitsPerSecond: 24e3,
				videoBitsPerSecond: Math.max(64e3, Math.min(21e4, Math.round(budgetBits / 6.5) - 24e3))
			},
			{
				maxDim: 220,
				fps: 12,
				maxDurationSec: 5,
				audioBitsPerSecond: 24e3,
				videoBitsPerSecond: Math.max(5e4, Math.min(13e4, Math.round(budgetBits / 5.5) - 24e3))
			},
			{
				maxDim: 180,
				fps: 10,
				maxDurationSec: 4,
				audioBitsPerSecond: 2e4,
				videoBitsPerSecond: Math.max(4e4, Math.min(85e3, Math.round(budgetBits / 4.5) - 2e4))
			}
		];
		let bestBlob = null;
		for (let i = 0; i < passes.length; i++) {
			const blob = await runVideoCompressionPass(objectUrl, mimeType, passes[i], i, passes.length, onProgress);
			if (!bestBlob || blob.size < bestBlob.size) bestBlob = blob;
			if (blob.size > 0 && blob.size <= maxRawBytes) {
				const dataUrl = await blobToDataUrl(blob);
				if (dataUrl.length <= maxBase64Chars) {
					onProgress(100, `Compressed ${formatSize(file.size)} → ${formatSize(blob.size)}`);
					return {
						dataUrl,
						originalBytes: file.size,
						compressedBytes: blob.size
					};
				}
			}
		}
		if (bestBlob && bestBlob.size > 0) {
			const dataUrl = await blobToDataUrl(bestBlob);
			if (dataUrl.length <= maxBase64Chars) {
				onProgress(100, `Compressed ${formatSize(file.size)} → ${formatSize(bestBlob.size)}`);
				return {
					dataUrl,
					originalBytes: file.size,
					compressedBytes: bestBlob.size
				};
			}
			throw new Error(`Even after 4 compression passes, video is ${formatSize(bestBlob.size)} (base64 ${Math.round(dataUrl.length / 1024)} KB, limit ${Math.round(maxBase64Chars / 1024)} KB). Try trimming to 3–5 seconds.`);
		}
		throw new Error("Could not compress this video. Try a shorter MP4 or WEBM clip.");
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
function GiftsView({ gifts, globalSearch, onCreateGift, onUpdateGift, onDeleteGift }) {
	const thumbInputRef = import_react$7.useRef(null);
	const videoInputRef = import_react$7.useRef(null);
	const fullscreenVideoRef = import_react$7.useRef(null);
	const [editingGift, setEditingGift] = import_react$7.useState(null);
	const [giftName, setGiftName] = import_react$7.useState("");
	const [coinPrice, setCoinPrice] = import_react$7.useState("100");
	const [thumbnailData, setThumbnailData] = import_react$7.useState("");
	const [videoData, setVideoData] = import_react$7.useState("");
	const [busyThumb, setBusyThumb] = import_react$7.useState(false);
	const [busyVideo, setBusyVideo] = import_react$7.useState(false);
	const [videoProgress, setVideoProgress] = import_react$7.useState(0);
	const [videoStatus, setVideoStatus] = import_react$7.useState("");
	const [videoCompressionNote, setVideoCompressionNote] = import_react$7.useState("");
	const [saving, setSaving] = import_react$7.useState(false);
	const [testingSave, setTestingSave] = import_react$7.useState(false);
	const [errorText, setErrorText] = import_react$7.useState("");
	const [successText, setSuccessText] = import_react$7.useState("");
	const [playingGiftId, setPlayingGiftId] = import_react$7.useState(null);
	const [fullscreenGift, setFullscreenGift] = import_react$7.useState(null);
	import_react$7.useEffect(() => {
		if (!fullscreenGift) return;
		const videoEl = fullscreenVideoRef.current;
		if (videoEl) {
			videoEl.muted = false;
			videoEl.volume = 1;
			videoEl.currentTime = 0;
			videoEl.play().catch(() => {});
		}
		const onKeyDown = (e) => {
			if (e.key === "Escape") setFullscreenGift(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [fullscreenGift]);
	const visibleGifts = import_react$7.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		if (!q) return gifts;
		return gifts.filter((g) => g.name.toLowerCase().includes(q));
	}, [gifts, globalSearch]);
	const clearForm = (keepSuccess = false) => {
		setEditingGift(null);
		setGiftName("");
		setCoinPrice("100");
		setThumbnailData("");
		setVideoData("");
		setVideoProgress(0);
		setVideoStatus("");
		setVideoCompressionNote("");
		setErrorText("");
		if (!keepSuccess) setSuccessText("");
		if (thumbInputRef.current) thumbInputRef.current.value = "";
		if (videoInputRef.current) videoInputRef.current.value = "";
	};
	const handlePickThumbnail = async (file) => {
		if (!file) return;
		setErrorText("");
		setSuccessText("");
		setBusyThumb(true);
		try {
			const compressed = await compressThumbnailToBase64(file);
			if (compressed.length + videoData.length > MAX_COMBINED_MEDIA_CHARS) throw new Error(`Thumbnail + video combined size exceeds Firestore's safe document limit. Remove or shrink the video first.`);
			setThumbnailData(compressed);
		} catch (err) {
			setErrorText(formatExactError(err));
		} finally {
			setBusyThumb(false);
			if (thumbInputRef.current) thumbInputRef.current.value = "";
		}
	};
	const handlePickVideo = async (file) => {
		if (!file) return;
		setErrorText("");
		setSuccessText("");
		setVideoCompressionNote("");
		setBusyVideo(true);
		setVideoProgress(2);
		setVideoStatus(`Compressing ${formatSize(file.size)} video…`);
		try {
			const result = await compressVideoToBase64(file, Math.min(MAX_VIDEO_CHARS, Math.max(2e5, MAX_COMBINED_MEDIA_CHARS - thumbnailData.length)), (pct, label) => {
				setVideoProgress(pct);
				setVideoStatus(label);
			});
			setVideoData(result.dataUrl);
			if (result.compressedBytes < result.originalBytes) setVideoCompressionNote(`Compressed ${formatSize(result.originalBytes)} → ${formatSize(result.compressedBytes)} (base64: ${approxKbFromBase64(result.dataUrl)} KB)`);
			else setVideoCompressionNote(`Ready: ${formatSize(result.originalBytes)} (base64: ${approxKbFromBase64(result.dataUrl)} KB)`);
		} catch (err) {
			setVideoProgress(0);
			setVideoStatus("");
			setErrorText(formatExactError(err));
		} finally {
			setBusyVideo(false);
			if (videoInputRef.current) videoInputRef.current.value = "";
		}
	};
	const handleStartEdit = (gift) => {
		setEditingGift(gift);
		setGiftName(gift.name);
		setCoinPrice(String(gift.coinPrice));
		setThumbnailData(gift.imageUrl || "");
		setVideoData(gift.videoUrl || "");
		setErrorText("");
		setSuccessText("");
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleSaveGift = async (e) => {
		e.preventDefault();
		setErrorText("");
		setSuccessText("");
		const cleanName = giftName.trim();
		const numericPrice = Math.floor(Number(coinPrice));
		if (!cleanName) {
			setErrorText("Gift name is required.");
			return;
		}
		if (cleanName.length > 40) {
			setErrorText("Gift name must be 40 characters or fewer.");
			return;
		}
		if (!Number.isFinite(numericPrice) || numericPrice < 1 || numericPrice > 1e7) {
			setErrorText("Coin price must be a whole number between 1 and 10,000,000.");
			return;
		}
		if (thumbnailData.length + videoData.length > MAX_COMBINED_MEDIA_CHARS) {
			setErrorText(`Combined media size (${((thumbnailData.length + videoData.length) / 1024).toFixed(0)} KB) exceeds safe Firestore limit (820 KB).`);
			return;
		}
		setSaving(true);
		try {
			const category = editingGift?.category || "Special";
			const active = editingGift ? editingGift.active : true;
			const artworkKey = thumbnailData ? "custom" : editingGift && editingGift.artworkKey !== "custom" ? editingGift.artworkKey : "rose";
			const payload = {
				name: cleanName,
				category,
				coinPrice: numericPrice,
				active,
				imageUrl: thumbnailData,
				videoUrl: videoData,
				artworkKey
			};
			if (editingGift) {
				await onUpdateGift(editingGift.id, payload);
				setSuccessText(`Gift updated — "${cleanName}" saved to Firestore.`);
			} else {
				await onCreateGift(payload);
				setSuccessText(`Gift added — "${cleanName}" saved to Firestore.`);
			}
			clearForm(true);
		} catch (err) {
			setErrorText(formatExactError(err));
		} finally {
			setSaving(false);
		}
	};
	const handleToggleActive = async (gift, nextActive) => {
		setErrorText("");
		try {
			await onUpdateGift(gift.id, { active: nextActive });
		} catch (err) {
			setErrorText(formatExactError(err));
		}
	};
	const handleTestAddGift = async () => {
		setErrorText("");
		setSuccessText("");
		setTestingSave(true);
		try {
			const canvas = document.createElement("canvas");
			canvas.width = 96;
			canvas.height = 96;
			const ctx = canvas.getContext("2d");
			if (ctx) {
				const g = ctx.createLinearGradient(0, 0, 96, 96);
				g.addColorStop(0, "#ec4899");
				g.addColorStop(1, "#6d28d9");
				ctx.fillStyle = g;
				ctx.fillRect(0, 0, 96, 96);
				ctx.fillStyle = "#fde68a";
				ctx.beginPath();
				ctx.arc(48, 48, 24, 0, Math.PI * 2);
				ctx.fill();
			}
			const thumb = canvas.toDataURL("image/jpeg", .7);
			const testPayload = {
				name: `Test Gift ${Math.floor(10 + Math.random() * 89)}`,
				category: "Special",
				coinPrice: 100,
				active: true,
				imageUrl: thumb,
				videoUrl: "",
				artworkKey: "custom"
			};
			await onCreateGift(testPayload);
			setSuccessText(`Gift added — "${testPayload.name}" saved to Firestore.`);
		} catch (err) {
			setErrorText(formatExactError(err));
		} finally {
			setTestingSave(false);
		}
	};
	const handleDelete = async (gift) => {
		setErrorText("");
		setSuccessText("");
		try {
			await onDeleteGift(gift.id);
			if (editingGift?.id === gift.id) clearForm(false);
			setSuccessText(`Gift deleted — "${gift.name}" removed from Firestore.`);
		} catch (err) {
			setErrorText(formatExactError(err));
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
		className: "space-y-6 max-w-5xl",
		children: [
			/* @__PURE__ */ import_jsx_runtime$8.jsxs("form", {
				onSubmit: (e) => void handleSaveGift(e),
				className: "nexo-card rounded-2xl p-6 space-y-5",
				noValidate: true,
				children: [
					/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("h2", {
							className: "text-lg font-semibold font-display text-white",
							children: editingGift ? `Edit Gift: ${editingGift.name}` : "Add New Gift"
						}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("p", {
							className: "text-xs text-purple-200/65 mt-0.5",
							children: [
								"Saved directly in Firestore ",
								/* @__PURE__ */ import_jsx_runtime$8.jsx("span", {
									className: "font-mono text-pink-300",
									children: "gifts"
								}),
								" collection — no Firebase Storage."
							]
						})] }), editingGift && /* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
							type: "button",
							onClick: () => clearForm(false),
							className: "h-8 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-purple-100 cursor-pointer",
							children: "Cancel Edit"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("label", {
							htmlFor: "simple-gift-name",
							className: "block text-xs font-medium text-purple-200/85 mb-1.5",
							children: "Gift Name"
						}), /* @__PURE__ */ import_jsx_runtime$8.jsx("input", {
							id: "simple-gift-name",
							type: "text",
							maxLength: 40,
							value: giftName,
							onChange: (e) => setGiftName(e.target.value),
							placeholder: "e.g. Golden Crown",
							className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white placeholder:text-purple-200/35 focus:border-pink-400 focus:outline-none"
						})] }), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("label", {
							htmlFor: "simple-gift-coins",
							className: "block text-xs font-medium text-purple-200/85 mb-1.5",
							children: "Coin Price"
						}), /* @__PURE__ */ import_jsx_runtime$8.jsx("input", {
							id: "simple-gift-coins",
							type: "number",
							min: 1,
							max: 1e7,
							value: coinPrice,
							onChange: (e) => setCoinPrice(e.target.value),
							placeholder: "100",
							className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-amber-300 font-mono placeholder:text-purple-200/35 focus:border-pink-400 focus:outline-none"
						})] })]
					}),
					/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
							className: "rounded-xl border border-purple-400/25 bg-white/[0.03] p-4 flex items-center gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "relative w-16 h-16 rounded-xl overflow-hidden border border-purple-400/30 bg-[#120627] shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(GiftArtwork, {
									name: giftName || "Thumbnail",
									artworkKey: thumbnailData ? "custom" : "rose",
									imageUrl: thumbnailData
								}), thumbnailData && /* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
									type: "button",
									onClick: () => setThumbnailData(""),
									"aria-label": "Remove thumbnail",
									className: "absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/80 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer",
									children: /* @__PURE__ */ import_jsx_runtime$8.jsx(X, { className: "w-3 h-3" })
								})]
							}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ import_jsx_runtime$8.jsx("input", {
										ref: thumbInputRef,
										type: "file",
										accept: "image/png,image/jpeg,image/webp,image/gif",
										className: "hidden",
										onChange: (e) => void handlePickThumbnail(e.target.files?.[0])
									}),
									/* @__PURE__ */ import_jsx_runtime$8.jsxs("button", {
										type: "button",
										onClick: () => thumbInputRef.current?.click(),
										disabled: busyThumb || saving,
										className: "h-9 px-3.5 inline-flex items-center gap-2 rounded-lg bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/40 text-xs font-semibold text-pink-100 cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(ImagePlus, { className: "w-4 h-4 text-pink-300" }), busyThumb ? "Compressing…" : "Upload Thumbnail"]
									}),
									/* @__PURE__ */ import_jsx_runtime$8.jsx("p", {
										className: "text-[11px] text-purple-200/60 mt-1.5 truncate",
										children: thumbnailData ? `Compressed base64: ${approxKbFromBase64(thumbnailData)} KB` : "PNG / JPG / WEBP (auto-compressed)"
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
							className: "rounded-xl border border-purple-400/25 bg-white/[0.03] p-4 space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("div", {
									className: "relative w-16 h-16 rounded-xl overflow-hidden border border-purple-400/30 bg-[#120627] shrink-0 flex items-center justify-center",
									children: videoData ? /* @__PURE__ */ import_jsx_runtime$8.jsxs(import_jsx_runtime$8.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("video", {
										src: videoData,
										muted: true,
										loop: true,
										autoPlay: true,
										playsInline: true,
										className: "w-full h-full object-cover"
									}), /* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
										type: "button",
										onClick: () => {
											setVideoData("");
											setVideoProgress(0);
											setVideoStatus("");
											setVideoCompressionNote("");
										},
										"aria-label": "Remove video",
										className: "absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/80 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer",
										children: /* @__PURE__ */ import_jsx_runtime$8.jsx(X, { className: "w-3 h-3" })
									})] }) : /* @__PURE__ */ import_jsx_runtime$8.jsx(Video, { className: "w-6 h-6 text-purple-300/60" })
								}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime$8.jsx("input", {
											ref: videoInputRef,
											type: "file",
											accept: "video/mp4,video/webm,video/quicktime",
											className: "hidden",
											onChange: (e) => void handlePickVideo(e.target.files?.[0])
										}),
										/* @__PURE__ */ import_jsx_runtime$8.jsxs("button", {
											type: "button",
											onClick: () => videoInputRef.current?.click(),
											disabled: busyVideo || saving,
											className: "h-9 px-3.5 inline-flex items-center gap-2 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 text-xs font-semibold text-violet-100 cursor-pointer disabled:opacity-50",
											children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(Video, { className: "w-4 h-4 text-violet-300" }), busyVideo ? `Compressing… ${videoProgress}%` : "Upload Video"]
										}),
										/* @__PURE__ */ import_jsx_runtime$8.jsx("p", {
											className: "text-[11px] text-purple-200/60 mt-1.5 truncate",
											children: busyVideo ? videoStatus || `Compressing… ${videoProgress}%` : videoCompressionNote ? videoCompressionNote : videoData ? `Base64 video: ${approxKbFromBase64(videoData)} KB` : "MP4 / WEBM / MOV (4–5 MB+ auto-compressed)"
										})
									]
								})]
							}), busyVideo && /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("div", {
									className: "w-full h-2 rounded-full bg-white/10 overflow-hidden",
									children: /* @__PURE__ */ import_jsx_runtime$8.jsx("div", {
										className: "h-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 transition-all duration-150",
										style: { width: `${Math.max(4, Math.min(100, videoProgress))}%` }
									})
								}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("p", {
									className: "text-[10px] text-purple-200/65 flex items-center justify-between",
									children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("span", { children: "Optimizing for Firestore…" }), /* @__PURE__ */ import_jsx_runtime$8.jsxs("span", {
										className: "font-mono text-pink-300",
										children: [videoProgress, "%"]
									})]
								})]
							})]
						})]
					}),
					errorText && /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						role: "alert",
						className: "rounded-xl bg-rose-500/15 border border-rose-400/50 px-4 py-3 text-rose-100 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
							className: "flex items-start gap-2.5 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(CircleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("p", {
									className: "text-xs font-semibold text-rose-200",
									children: "Save failed — exact error:"
								}), /* @__PURE__ */ import_jsx_runtime$8.jsx("p", {
									className: "font-mono text-[11px] leading-relaxed break-all mt-0.5 text-rose-100",
									children: errorText
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
							type: "button",
							onClick: () => setErrorText(""),
							"aria-label": "Dismiss error",
							className: "text-rose-300 hover:text-white cursor-pointer shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime$8.jsx(X, { className: "w-4 h-4" })
						})]
					}),
					successText && /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						role: "status",
						className: "rounded-xl bg-emerald-500/15 border border-emerald-400/50 px-4 py-3 text-emerald-100 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$8.jsx("span", {
								className: "text-xs font-medium",
								children: successText
							})]
						}), /* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
							type: "button",
							onClick: () => setSuccessText(""),
							"aria-label": "Dismiss success",
							className: "text-emerald-300 hover:text-white cursor-pointer shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime$8.jsx(X, { className: "w-4 h-4" })
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						className: "flex flex-wrap items-center justify-end gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("button", {
							type: "button",
							onClick: () => void handleTestAddGift(),
							disabled: testingSave || saving || busyThumb || busyVideo,
							className: "h-10 px-4 inline-flex items-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/30 text-xs font-semibold text-purple-100 cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(FlaskConical, { className: "w-4 h-4 text-pink-300" }), testingSave ? "Testing…" : "Test Add Gift"]
						}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("button", {
							type: "submit",
							disabled: saving || testingSave || busyThumb || busyVideo,
							className: "h-10 px-6 nexo-btn-primary inline-flex items-center gap-2 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(Save, { className: "w-4 h-4" }), saving ? "Saving…" : editingGift ? "Update Gift" : "Save Gift"]
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("div", {
					className: "flex items-center justify-between gap-3",
					children: /* @__PURE__ */ import_jsx_runtime$8.jsxs("h3", {
						className: "text-sm font-semibold font-display text-white flex items-center gap-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime$8.jsx(Gift, { className: "w-4 h-4 text-pink-400" }),
							"Saved Gifts (",
							visibleGifts.length,
							")"
						]
					})
				}), visibleGifts.length === 0 ? /* @__PURE__ */ import_jsx_runtime$8.jsx("div", {
					className: "nexo-card rounded-2xl p-10 text-center text-sm text-purple-200/65",
					children: "No gifts saved yet. Enter a name, coin price, optional thumbnail or small video above, then click Save Gift."
				}) : /* @__PURE__ */ import_jsx_runtime$8.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: visibleGifts.map((gift) => {
						const hasVideo = Boolean(gift.videoUrl);
						const isPlaying = playingGiftId === gift.id && hasVideo;
						return /* @__PURE__ */ import_jsx_runtime$8.jsxs("article", {
							className: "nexo-card rounded-2xl overflow-hidden flex flex-col",
							children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "relative aspect-[4/3] w-full bg-[#120627] overflow-hidden",
								children: [isPlaying ? /* @__PURE__ */ import_jsx_runtime$8.jsx("video", {
									src: gift.videoUrl,
									autoPlay: true,
									muted: false,
									controls: true,
									playsInline: true,
									onLoadedMetadata: (e) => {
										e.currentTarget.muted = false;
										e.currentTarget.volume = 1;
									},
									onPlay: (e) => {
										e.currentTarget.muted = false;
										e.currentTarget.volume = 1;
									},
									onEnded: () => setPlayingGiftId(null),
									className: "w-full h-full object-cover"
								}) : /* @__PURE__ */ import_jsx_runtime$8.jsx(GiftArtwork, {
									name: gift.name,
									artworkKey: gift.artworkKey,
									imageUrl: gift.imageUrl
								}), hasVideo && /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
									className: "absolute bottom-2.5 right-2.5 flex items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
										type: "button",
										onClick: () => setPlayingGiftId(isPlaying ? null : gift.id),
										className: "h-7 px-2.5 rounded-lg bg-black/75 hover:bg-pink-600/90 border border-white/20 text-[11px] font-medium text-white inline-flex items-center gap-1 cursor-pointer transition-colors",
										children: isPlaying ? /* @__PURE__ */ import_jsx_runtime$8.jsxs(import_jsx_runtime$8.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(Square, { className: "w-3 h-3" }), "Stop"] }) : /* @__PURE__ */ import_jsx_runtime$8.jsxs(import_jsx_runtime$8.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(Play, { className: "w-3 h-3" }), "Play Video"] })
									}), /* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
										type: "button",
										onClick: () => {
											setPlayingGiftId(null);
											setFullscreenGift(gift);
										},
										"aria-label": `Full screen ${gift.name}`,
										title: "Preview full screen",
										className: "h-7 w-7 rounded-lg bg-black/75 hover:bg-violet-600/90 border border-white/20 text-white inline-flex items-center justify-center cursor-pointer transition-colors",
										children: /* @__PURE__ */ import_jsx_runtime$8.jsx(Maximize2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
								className: "p-4 space-y-3",
								children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("h4", {
											className: "text-base font-semibold font-display text-white truncate",
											children: gift.name
										}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("p", {
											className: "text-xs font-mono text-amber-300 mt-0.5 tabular-nums",
											children: [gift.coinPrice.toLocaleString(), " Coins"]
										})]
									}), /* @__PURE__ */ import_jsx_runtime$8.jsx(ToggleSwitch, {
										checked: gift.active,
										onChange: (next) => void handleToggleActive(gift, next),
										label: `Toggle ${gift.name}`
									})]
								}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime$8.jsxs("button", {
										type: "button",
										onClick: () => handleStartEdit(gift),
										className: "h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-white cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(Pencil, { className: "w-3.5 h-3.5" }), "Edit"]
									}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("button", {
										type: "button",
										onClick: () => void handleDelete(gift),
										className: "h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-xs font-medium text-rose-200 cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime$8.jsx(Trash2, { className: "w-3.5 h-3.5" }), "Delete"]
									})]
								})]
							})]
						}, gift.id);
					})
				})]
			}),
			fullscreenGift && fullscreenGift.videoUrl && /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
				className: "fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `${fullscreenGift.name} full screen preview`,
				onClick: () => setFullscreenGift(null),
				children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("button", {
					type: "button",
					onClick: () => setFullscreenGift(null),
					"aria-label": "Close full screen preview",
					className: "absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-pink-600 border border-white/25 text-white flex items-center justify-center cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime$8.jsx(X, { className: "w-5 h-5" })
				}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
					className: "relative max-w-full max-h-full flex flex-col items-center gap-3",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("video", {
						ref: fullscreenVideoRef,
						src: fullscreenGift.videoUrl,
						autoPlay: true,
						muted: false,
						controls: true,
						playsInline: true,
						onLoadedMetadata: (e) => {
							e.currentTarget.muted = false;
							e.currentTarget.volume = 1;
						},
						onPlay: (e) => {
							e.currentTarget.muted = false;
							e.currentTarget.volume = 1;
						},
						onEnded: () => setFullscreenGift(null),
						className: "max-w-[96vw] max-h-[84vh] rounded-2xl border border-pink-400/35 shadow-2xl bg-black"
					}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("div", {
						className: "text-center",
						children: [/* @__PURE__ */ import_jsx_runtime$8.jsx("p", {
							className: "text-sm font-semibold text-white",
							children: fullscreenGift.name
						}), /* @__PURE__ */ import_jsx_runtime$8.jsxs("p", {
							className: "text-xs font-mono text-amber-300",
							children: [fullscreenGift.coinPrice.toLocaleString(), " Coins"]
						})]
					})]
				})]
			})
		]
	});
}
var import_react$7, import_jsx_runtime$8, MAX_THUMB_CHARS, MAX_INPUT_VIDEO_BYTES, MAX_VIDEO_CHARS, MAX_COMBINED_MEDIA_CHARS;
function init_GiftsView() {
	return (init_GiftsView = __esmMin((() => {
		import_react$7 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_image_plus(), init_video(), init_save(), init_trash_2(), init_pencil(), init_x(), init_circle_alert(), init_circle_check(), init_play(), init_square(), init_maximize_2(), init_gift(), init_flask_conical();
		init_SharedUI();
		import_jsx_runtime$8 = require_jsx_runtime();
		MAX_THUMB_CHARS = 12e4;
		MAX_INPUT_VIDEO_BYTES = 0xf00000;
		MAX_VIDEO_CHARS = 7e5;
		MAX_COMBINED_MEDIA_CHARS = 82e4;
	})))();
}
// src/views/CoinPackagesView.tsx
function CoinPackagesView({ packages, onCreatePackage, onUpdatePackage, onDeletePackage }) {
	const [modalOpen, setModalOpen] = import_react$6.useState(false);
	const [editing, setEditing] = import_react$6.useState(null);
	const [tier, setTier] = import_react$6.useState("popular");
	const [badgeLabel, setBadgeLabel] = import_react$6.useState("POPULAR");
	const [coins, setCoins] = import_react$6.useState(550);
	const [isUnlimited, setIsUnlimited] = import_react$6.useState(false);
	const [priceUsd, setPriceUsd] = import_react$6.useState(5);
	const [comparePriceUsd, setComparePriceUsd] = import_react$6.useState(6.99);
	const [bonusPct, setBonusPct] = import_react$6.useState(10);
	const [featuresText, setFeaturesText] = import_react$6.useState("Instant delivery\n+10% bonus coins");
	const [saving, setSaving] = import_react$6.useState(false);
	const activeCount = packages.filter((p) => p.active).length;
	const totalSales = packages.reduce((sum, p) => sum + (Number(p.salesCount) || 0), 0);
	const totalRevenue = packages.reduce((sum, p) => sum + (Number(p.salesCount) || 0) * (Number(p.priceUsd) || 0), 0);
	const openCreate = () => {
		setEditing(null);
		setTier("popular");
		setBadgeLabel("SPECIAL");
		setCoins(1e3);
		setIsUnlimited(false);
		setPriceUsd(9.99);
		setComparePriceUsd(12.99);
		setBonusPct(15);
		setFeaturesText("Instant delivery\n+15% bonus coins");
		setModalOpen(true);
	};
	const openEdit = (pkg) => {
		setEditing(pkg);
		setTier(pkg.tier);
		setBadgeLabel(pkg.badgeLabel);
		setCoins(pkg.coins);
		setIsUnlimited(pkg.isUnlimited);
		setPriceUsd(pkg.priceUsd);
		setComparePriceUsd(pkg.comparePriceUsd);
		setBonusPct(pkg.bonusPct);
		setFeaturesText(pkg.features.join("\n"));
		setModalOpen(true);
	};
	const handleSave = async (e) => {
		e.preventDefault();
		setSaving(true);
		try {
			const features = featuresText.split("\n").map((line) => line.trim()).filter(Boolean).slice(0, 6);
			const payload = {
				tier,
				badgeLabel: (badgeLabel.trim() || tier.toUpperCase()).slice(0, 24),
				coins: Math.max(0, Number(coins) || 0),
				isUnlimited,
				priceUsd: Math.max(.01, Number(priceUsd) || 1),
				comparePriceUsd: Math.max(0, Number(comparePriceUsd) || 0),
				bonusPct: Math.max(0, Math.min(500, Number(bonusPct) || 0)),
				features: features.length > 0 ? features : ["Instant delivery"],
				salesCount: editing ? editing.salesCount : 0,
				active: editing ? editing.active : true
			};
			if (editing) await onUpdatePackage(editing.id, payload);
			else await onCreatePackage(payload);
			setModalOpen(false);
		} finally {
			setSaving(false);
		}
	};
	const ordered = [...packages].sort((a, b) => a.priceUsd - b.priceUsd);
	return /* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$7.jsx(KpiCard, {
						label: "Total Packages",
						value: packages.length.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$7.jsx(Coins, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$7.jsx(KpiCard, {
						label: "Active Packages",
						value: activeCount.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$7.jsx(ShoppingBag, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$7.jsx(KpiCard, {
						label: "Total Sales",
						value: totalSales.toLocaleString(),
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$7.jsx(TrendingUp, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$7.jsx(KpiCard, {
						label: "Est. Revenue",
						value: `$${totalRevenue.toLocaleString(void 0, { maximumFractionDigits: 2 })}`,
						tone: "emerald",
						icon: /* @__PURE__ */ import_jsx_runtime$7.jsx(DollarSign, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$7.jsx("div", {
				className: "flex items-center justify-end",
				children: /* @__PURE__ */ import_jsx_runtime$7.jsxs("button", {
					type: "button",
					onClick: openCreate,
					className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
					children: [/* @__PURE__ */ import_jsx_runtime$7.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add Package"]
				})
			}),
			packages.length === 0 ? /* @__PURE__ */ import_jsx_runtime$7.jsx(EmptyCollectionState, {
				title: "No coin packages configured",
				description: "Create your first coin bundle — active packages sync live to your app.",
				primaryLabel: "Add Package",
				onPrimary: openCreate
			}) : /* @__PURE__ */ import_jsx_runtime$7.jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5",
				children: ordered.map((pkg) => {
					const isVip = pkg.tier === "vip";
					const isPopular = pkg.tier === "popular";
					return /* @__PURE__ */ import_jsx_runtime$7.jsxs("article", {
						className: `rounded-2xl overflow-hidden flex flex-col border transition-transform hover:-translate-y-0.5 ${isVip ? "bg-gradient-to-b from-[#30124d] to-[#16072d] border-amber-400/60 shadow-[0_0_32px_-8px_rgba(245,185,66,0.35)]" : isPopular ? "bg-gradient-to-b from-[#280f4c] to-[#16082e] border-pink-400/55" : "nexo-card"}`,
						children: [
							/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
								className: "p-4 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime$7.jsxs("span", {
									className: `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${isVip ? "bg-amber-400/20 text-amber-200 border border-amber-400/45" : isPopular ? "bg-pink-500/25 text-pink-200 border border-pink-400/45" : "bg-white/10 text-purple-200 border border-white/15"}`,
									children: [isVip && /* @__PURE__ */ import_jsx_runtime$7.jsx(Crown, { className: "w-3 h-3" }), pkg.badgeLabel]
								}), /* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("button", {
										type: "button",
										onClick: () => openEdit(pkg),
										"aria-label": `Edit ${pkg.badgeLabel}`,
										className: "w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 text-purple-200 flex items-center justify-center cursor-pointer",
										children: /* @__PURE__ */ import_jsx_runtime$7.jsx(Pencil, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ import_jsx_runtime$7.jsx("button", {
										type: "button",
										onClick: () => void onDeletePackage(pkg.id),
										"aria-label": `Delete ${pkg.badgeLabel}`,
										className: "w-7 h-7 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 flex items-center justify-center cursor-pointer",
										children: /* @__PURE__ */ import_jsx_runtime$7.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime$7.jsx("div", {
								className: "px-4",
								children: /* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
									className: "relative h-28 rounded-xl overflow-hidden border border-white/10 bg-gradient-to-br from-amber-500/15 via-[#1c0a3a] to-pink-500/15 flex flex-col items-center justify-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("div", {
										className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 flex items-center justify-center shadow-[0_0_24px_-4px_rgba(245,185,66,0.6)]",
										children: /* @__PURE__ */ import_jsx_runtime$7.jsx(Coins, { className: "w-6 h-6 text-[#2a0c4e]" })
									}), isVip && /* @__PURE__ */ import_jsx_runtime$7.jsx("span", {
										className: "text-[10px] font-bold tracking-widest text-amber-200 uppercase",
										children: "VIP Exclusive"
									})]
								})
							}),
							/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
								className: "p-5 flex-1 flex flex-col gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
										className: "flex items-baseline gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("span", {
											className: "text-2xl font-bold font-display text-white tabular-nums",
											children: pkg.isUnlimited ? "Unlimited" : pkg.coins.toLocaleString()
										}), /* @__PURE__ */ import_jsx_runtime$7.jsx("span", {
											className: "text-xs text-purple-200/70",
											children: "Coins"
										})]
									}), /* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
										className: "mt-1.5 flex items-baseline gap-2 flex-wrap",
										children: [
											/* @__PURE__ */ import_jsx_runtime$7.jsxs("span", {
												className: `text-xl font-bold font-mono tabular-nums ${isVip ? "text-amber-300" : "text-white"}`,
												children: ["$", pkg.priceUsd.toFixed(2)]
											}),
											pkg.comparePriceUsd > pkg.priceUsd && /* @__PURE__ */ import_jsx_runtime$7.jsxs("span", {
												className: "text-xs font-mono text-purple-200/45 line-through tabular-nums",
												children: ["$", pkg.comparePriceUsd.toFixed(2)]
											}),
											pkg.bonusPct > 0 && /* @__PURE__ */ import_jsx_runtime$7.jsxs("span", {
												className: "text-[10px] font-semibold px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-200 border border-pink-400/30",
												children: [
													"+",
													pkg.bonusPct,
													"% Bonus"
												]
											})
										]
									})] }),
									/* @__PURE__ */ import_jsx_runtime$7.jsx("ul", {
										className: "space-y-1.5 text-xs text-purple-100/80",
										children: pkg.features.map((feat, idx) => /* @__PURE__ */ import_jsx_runtime$7.jsxs("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime$7.jsx(Check, { className: "w-3.5 h-3.5 text-pink-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$7.jsx("span", { children: feat })]
										}, idx))
									}),
									/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
										className: "mt-auto pt-3 border-t border-white/[0.08] space-y-3",
										children: [/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("span", {
												className: pkg.active ? "text-emerald-400 font-medium" : "text-purple-200/45",
												children: pkg.active ? "Active" : "Disabled"
											}), /* @__PURE__ */ import_jsx_runtime$7.jsx(ToggleSwitch, {
												checked: pkg.active,
												onChange: (next) => void onUpdatePackage(pkg.id, { active: next }),
												label: `Toggle ${pkg.badgeLabel}`
											})]
										}), /* @__PURE__ */ import_jsx_runtime$7.jsxs("button", {
											type: "button",
											onClick: () => openEdit(pkg),
											className: `w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer ${isVip ? "nexo-btn-primary" : "bg-white/[0.07] hover:bg-white/12 border border-purple-400/25 text-white"}`,
											children: [/* @__PURE__ */ import_jsx_runtime$7.jsx(Pencil, { className: "w-3.5 h-3.5" }), "Edit Package"]
										})]
									})
								]
							})
						]
					}, pkg.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$7.jsx(Modal, {
				open: modalOpen,
				title: editing ? "Edit Coin Package" : "Add Coin Package",
				onClose: () => setModalOpen(false),
				children: /* @__PURE__ */ import_jsx_runtime$7.jsxs("form", {
					onSubmit: handleSave,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Tier"
							}), /* @__PURE__ */ import_jsx_runtime$7.jsxs("select", {
								value: tier,
								onChange: (e) => setTier(e.target.value),
								className: "w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:outline-none",
								children: [
									/* @__PURE__ */ import_jsx_runtime$7.jsx("option", {
										value: "starter",
										children: "Starter"
									}),
									/* @__PURE__ */ import_jsx_runtime$7.jsx("option", {
										value: "popular",
										children: "Popular"
									}),
									/* @__PURE__ */ import_jsx_runtime$7.jsx("option", {
										value: "best_value",
										children: "Best Value"
									}),
									/* @__PURE__ */ import_jsx_runtime$7.jsx("option", {
										value: "vip",
										children: "VIP Exclusive"
									})
								]
							})] }), /* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Badge Label"
							}), /* @__PURE__ */ import_jsx_runtime$7.jsx("input", {
								required: true,
								value: badgeLabel,
								onChange: (e) => setBadgeLabel(e.target.value),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
							className: "grid grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "Coins"
								}), /* @__PURE__ */ import_jsx_runtime$7.jsx("input", {
									type: "number",
									min: 0,
									value: coins,
									onChange: (e) => setCoins(Number(e.target.value)),
									className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
								})] }),
								/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "Price ($)"
								}), /* @__PURE__ */ import_jsx_runtime$7.jsx("input", {
									type: "number",
									step: "0.01",
									min: .01,
									value: priceUsd,
									onChange: (e) => setPriceUsd(Number(e.target.value)),
									className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
								})] }),
								/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "Bonus (%)"
								}), /* @__PURE__ */ import_jsx_runtime$7.jsx("input", {
									type: "number",
									min: 0,
									max: 500,
									value: bonusPct,
									onChange: (e) => setBonusPct(Number(e.target.value)),
									className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
								})] })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
							className: "flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-purple-100",
							children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("span", { children: "Mark as Unlimited Coins (VIP)" }), /* @__PURE__ */ import_jsx_runtime$7.jsx(ToggleSwitch, {
								checked: isUnlimited,
								onChange: setIsUnlimited
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Features (one per line, max 6)"
						}), /* @__PURE__ */ import_jsx_runtime$7.jsx("textarea", {
							rows: 3,
							value: featuresText,
							onChange: (e) => setFeaturesText(e.target.value),
							className: "w-full p-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-xs text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$7.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$7.jsx("button", {
								type: "button",
								onClick: () => setModalOpen(false),
								className: "px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime$7.jsx("button", {
								type: "submit",
								disabled: saving,
								className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
								children: saving ? "Saving…" : "Save Package"
							})]
						})
					]
				})
			})
		]
	});
}
var import_react$6, import_jsx_runtime$7;
function init_CoinPackagesView() {
	return (init_CoinPackagesView = __esmMin((() => {
		import_react$6 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_coins(), init_shopping_bag(), init_dollar_sign(), init_trending_up(), init_plus(), init_pencil(), init_trash_2(), init_check(), init_crown();
		init_SharedUI();
		import_jsx_runtime$7 = require_jsx_runtime();
	})))();
}
// src/views/BannersView.tsx
function BannersView({ banners, globalSearch, onCreateBanner, onUpdateBanner, onDeleteBanner }) {
	const [tab, setTab] = import_react$5.useState("all");
	const [modalOpen, setModalOpen] = import_react$5.useState(false);
	const [previewBanner, setPreviewBanner] = import_react$5.useState(null);
	const [editing, setEditing] = import_react$5.useState(null);
	const [title, setTitle] = import_react$5.useState("");
	const [subtitle, setSubtitle] = import_react$5.useState("LIVE · JOIN · WIN REWARDS");
	const [ctaLabel, setCtaLabel] = import_react$5.useState("Explore Now");
	const [placement, setPlacement] = import_react$5.useState("Home Page · Top Banner");
	const [position, setPosition] = import_react$5.useState("Top Banner");
	const [theme, setTheme] = import_react$5.useState("pk_battle");
	const [saving, setSaving] = import_react$5.useState(false);
	const activeCount = banners.filter((b) => b.active).length;
	const totalImpressions = banners.reduce((sum, b) => sum + (Number(b.impressions) || 0), 0);
	const totalClicks = banners.reduce((sum, b) => sum + (Number(b.clicks) || 0), 0);
	const filtered = import_react$5.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		return banners.filter((b) => {
			if (tab === "active" && !b.active) return false;
			if (tab === "inactive" && b.active) return false;
			if (!q) return true;
			return b.title.toLowerCase().includes(q) || b.placement.toLowerCase().includes(q);
		});
	}, [
		banners,
		tab,
		globalSearch
	]);
	const openCreate = () => {
		setEditing(null);
		setTitle("");
		setSubtitle("LIVE · JOIN · WIN REWARDS");
		setCtaLabel("Explore Now");
		setPlacement("Home Page · Top Banner");
		setPosition("Top Banner");
		setTheme("pk_battle");
		setModalOpen(true);
	};
	const openEdit = (b) => {
		setEditing(b);
		setTitle(b.title);
		setSubtitle(b.subtitle);
		setCtaLabel(b.ctaLabel);
		setPlacement(b.placement);
		setPosition(b.position);
		setTheme(b.theme);
		setModalOpen(true);
	};
	const handleSave = async (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		setSaving(true);
		try {
			const payload = {
				title: title.trim().slice(0, 60),
				subtitle: subtitle.trim().slice(0, 80),
				ctaLabel: (ctaLabel.trim() || "View").slice(0, 24),
				placement: placement.trim().slice(0, 60),
				position: position.trim().slice(0, 40),
				impressions: editing ? editing.impressions : 0,
				clicks: editing ? editing.clicks : 0,
				active: editing ? editing.active : true,
				theme,
				imageUrl: ""
			};
			if (editing) await onUpdateBanner(editing.id, payload);
			else await onCreateBanner(payload);
			setModalOpen(false);
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$6.jsx(KpiCard, {
						label: "Total Banners",
						value: banners.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$6.jsx(Image$1, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$6.jsx(KpiCard, {
						label: "Active Banners",
						value: activeCount.toLocaleString(),
						tone: "emerald",
						icon: /* @__PURE__ */ import_jsx_runtime$6.jsx(CircleCheck, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$6.jsx(KpiCard, {
						label: "Total Impressions",
						value: totalImpressions >= 1e3 ? `${(totalImpressions / 1e3).toFixed(1)}K` : String(totalImpressions),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$6.jsx(Eye, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$6.jsx(KpiCard, {
						label: "Total Clicks",
						value: totalClicks >= 1e3 ? `${(totalClicks / 1e3).toFixed(1)}K` : String(totalClicks),
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$6.jsx(MousePointerClick, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch",
				children: [/* @__PURE__ */ import_jsx_runtime$6.jsxs("button", {
					type: "button",
					onClick: openCreate,
					className: "lg:col-span-8 rounded-2xl border-2 border-dashed border-pink-400/35 bg-purple-950/35 hover:bg-purple-900/30 transition-colors p-8 flex flex-col items-center justify-center text-center cursor-pointer",
					children: [
						/* @__PURE__ */ import_jsx_runtime$6.jsx("div", {
							className: "w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/30 mb-3",
							children: /* @__PURE__ */ import_jsx_runtime$6.jsx(CloudUpload, { className: "w-6 h-6" })
						}),
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("p", {
							className: "text-base font-semibold text-white",
							children: ["Create a new promotional ", /* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "text-pink-400",
								children: "banner"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$6.jsx("p", {
							className: "text-xs text-purple-200/65 mt-1",
							children: "Click to configure banner copy, theme, placement, and CTA"
						}),
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("span", {
							className: "mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white/10 border border-purple-400/25 text-xs font-medium text-white",
							children: [/* @__PURE__ */ import_jsx_runtime$6.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add New Banner"]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
					className: "lg:col-span-4 nexo-card rounded-2xl p-5 flex flex-col justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
						className: "flex items-center gap-2 text-sm font-semibold text-white",
						children: [/* @__PURE__ */ import_jsx_runtime$6.jsx(Sparkles, { className: "w-4 h-4 text-pink-400" }), "Banner Guidelines"]
					}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("ul", {
						className: "space-y-2.5 text-xs text-purple-200/75",
						children: [
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "font-semibold text-white",
								children: "Recommended Size:"
							}), " 1200 × 420 px (Desktop), 1080 × 380 px (Mobile)"] }),
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "font-semibold text-white",
								children: "Safe Zone:"
							}), " Keep key headlines centered within 80% width"] }),
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "font-semibold text-white",
								children: "Format:"
							}), " JPG, PNG, WEBP up to 5MB"] }),
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "font-semibold text-white",
								children: "Display Positions:"
							}), " Home Page, Live Page, Events"] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("div", {
					className: "flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20",
					children: [
						["all", `All Banners (${banners.length})`],
						["active", `Active (${activeCount})`],
						["inactive", `Inactive (${banners.length - activeCount})`]
					].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$6.jsx("button", {
						type: "button",
						onClick: () => setTab(id),
						className: `px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
						children: label
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("button", {
					type: "button",
					onClick: openCreate,
					className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap",
					children: [/* @__PURE__ */ import_jsx_runtime$6.jsx(Plus, { className: "w-3.5 h-3.5" }), "Add New Banner"]
				})]
			}),
			banners.length === 0 ? /* @__PURE__ */ import_jsx_runtime$6.jsx(EmptyCollectionState, {
				title: "No banners configured",
				description: "Create a promotional banner — active banners sync live to your app.",
				primaryLabel: "Create Banner",
				onPrimary: openCreate
			}) : /* @__PURE__ */ import_jsx_runtime$6.jsx("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
				children: filtered.map((banner) => /* @__PURE__ */ import_jsx_runtime$6.jsxs("article", {
					className: "nexo-card rounded-2xl overflow-hidden flex flex-col",
					children: [/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ import_jsx_runtime$6.jsx(BannerVisual, {
								title: banner.title,
								subtitle: banner.subtitle,
								ctaLabel: banner.ctaLabel,
								theme: banner.theme,
								imageUrl: banner.imageUrl
							}),
							/* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-black/55 border border-white/20 text-[10px] font-bold tracking-wider text-white backdrop-blur-sm",
								children: banner.active ? "ACTIVE" : "INACTIVE"
							}),
							/* @__PURE__ */ import_jsx_runtime$6.jsx("span", {
								className: "absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/55 border border-white/15 text-[10px] font-mono text-purple-100 backdrop-blur-sm",
								children: "1200 × 420"
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
						className: "p-4 flex flex-col gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("h3", {
									className: "text-sm font-semibold text-white truncate",
									children: banner.title
								}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("p", {
									className: "text-xs text-purple-200/60 mt-0.5",
									children: [
										banner.placement,
										" · ",
										(banner.impressions / 1e3).toFixed(1),
										"K views ·",
										" ",
										(banner.clicks / 1e3).toFixed(1),
										"K clicks"
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime$6.jsx("div", {
								className: "flex items-center gap-2 shrink-0",
								children: /* @__PURE__ */ import_jsx_runtime$6.jsx(ToggleSwitch, {
									checked: banner.active,
									onChange: (next) => void onUpdateBanner(banner.id, { active: next }),
									label: `Toggle ${banner.title}`
								})
							})]
						}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
							className: "flex items-center justify-end gap-2 pt-2 border-t border-white/[0.06]",
							children: [
								/* @__PURE__ */ import_jsx_runtime$6.jsxs("button", {
									type: "button",
									onClick: () => setPreviewBanner(banner),
									className: "h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime$6.jsx(Maximize2, { className: "w-3 h-3" }), "Preview"]
								}),
								/* @__PURE__ */ import_jsx_runtime$6.jsxs("button", {
									type: "button",
									onClick: () => openEdit(banner),
									className: "h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime$6.jsx(Pencil, { className: "w-3 h-3" }), "Edit"]
								}),
								/* @__PURE__ */ import_jsx_runtime$6.jsxs("button", {
									type: "button",
									onClick: () => void onDeleteBanner(banner.id),
									className: "h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-xs font-medium text-rose-200 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime$6.jsx(Trash2, { className: "w-3 h-3" }), "Delete"]
								})
							]
						})]
					})]
				}, banner.id))
			}),
			/* @__PURE__ */ import_jsx_runtime$6.jsx(Modal, {
				open: Boolean(previewBanner),
				title: previewBanner?.title || "Preview",
				subtitle: previewBanner?.placement,
				onClose: () => setPreviewBanner(null),
				wide: true,
				children: previewBanner && /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("div", {
						className: "rounded-xl overflow-hidden border border-purple-400/30",
						children: /* @__PURE__ */ import_jsx_runtime$6.jsx(BannerVisual, {
							title: previewBanner.title,
							subtitle: previewBanner.subtitle,
							ctaLabel: previewBanner.ctaLabel,
							theme: previewBanner.theme,
							imageUrl: previewBanner.imageUrl
						})
					}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
						className: "flex items-center justify-between text-xs text-purple-200/75",
						children: [
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("span", { children: ["Impressions: ", /* @__PURE__ */ import_jsx_runtime$6.jsx("strong", {
								className: "text-white font-mono",
								children: previewBanner.impressions.toLocaleString()
							})] }),
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("span", { children: ["Clicks: ", /* @__PURE__ */ import_jsx_runtime$6.jsx("strong", {
								className: "text-white font-mono",
								children: previewBanner.clicks.toLocaleString()
							})] }),
							/* @__PURE__ */ import_jsx_runtime$6.jsxs("span", { children: ["CTR: ", /* @__PURE__ */ import_jsx_runtime$6.jsxs("strong", {
								className: "text-emerald-300 font-mono",
								children: [previewBanner.impressions ? (previewBanner.clicks / previewBanner.impressions * 100).toFixed(2) : "0.00", "%"]
							})] })
						]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime$6.jsx(Modal, {
				open: modalOpen,
				title: editing ? "Edit Banner" : "Create Banner",
				onClose: () => setModalOpen(false),
				children: /* @__PURE__ */ import_jsx_runtime$6.jsxs("form", {
					onSubmit: handleSave,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Headline Title"
						}), /* @__PURE__ */ import_jsx_runtime$6.jsx("input", {
							required: true,
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "e.g. PK Battle Finals",
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Subtitle"
						}), /* @__PURE__ */ import_jsx_runtime$6.jsx("input", {
							value: subtitle,
							onChange: (e) => setSubtitle(e.target.value),
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "CTA Button Label"
							}), /* @__PURE__ */ import_jsx_runtime$6.jsx("input", {
								required: true,
								value: ctaLabel,
								onChange: (e) => setCtaLabel(e.target.value),
								className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
							})] }), /* @__PURE__ */ import_jsx_runtime$6.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("label", {
								className: "block text-xs font-medium text-purple-200/80 mb-1.5",
								children: "Theme Style"
							}), /* @__PURE__ */ import_jsx_runtime$6.jsxs("select", {
								value: theme,
								onChange: (e) => setTheme(e.target.value),
								className: "w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:outline-none",
								children: [
									/* @__PURE__ */ import_jsx_runtime$6.jsx("option", {
										value: "pk_battle",
										children: "PK Battle Arena"
									}),
									/* @__PURE__ */ import_jsx_runtime$6.jsx("option", {
										value: "events",
										children: "Popular Events"
									}),
									/* @__PURE__ */ import_jsx_runtime$6.jsx("option", {
										value: "rewards",
										children: "Live Rewards"
									}),
									/* @__PURE__ */ import_jsx_runtime$6.jsx("option", {
										value: "challenge",
										children: "Host Challenge"
									})
								]
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Placement"
						}), /* @__PURE__ */ import_jsx_runtime$6.jsx("input", {
							required: true,
							value: placement,
							onChange: (e) => setPlacement(e.target.value),
							className: "w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime$6.jsxs("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime$6.jsx("button", {
								type: "button",
								onClick: () => setModalOpen(false),
								className: "px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ import_jsx_runtime$6.jsx("button", {
								type: "submit",
								disabled: saving,
								className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
								children: saving ? "Saving…" : "Save Banner"
							})]
						})
					]
				})
			})
		]
	});
}
var import_react$5, import_jsx_runtime$6;
function init_BannersView() {
	return (init_BannersView = __esmMin((() => {
		import_react$5 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_image(), init_circle_check(), init_eye(), init_mouse_pointer_click(), init_plus(), init_cloud_upload(), init_pencil(), init_trash_2(), init_maximize_2(), init_sparkles();
		init_SharedUI();
		import_jsx_runtime$6 = require_jsx_runtime();
	})))();
}
// src/views/ReportsView.tsx
function ReportsView({ reports, globalSearch, onUpdateReport }) {
	const [tab, setTab] = import_react$4.useState("all");
	const [localSearch, setLocalSearch] = import_react$4.useState("");
	const pendingCount = reports.filter((r) => r.status === "pending").length;
	const reviewCount = reports.filter((r) => r.status === "under_review").length;
	const bannedCount = reports.filter((r) => r.status === "actioned").length;
	const dismissedCount = reports.filter((r) => r.status === "dismissed").length;
	const filtered = import_react$4.useMemo(() => {
		const q = (localSearch || globalSearch).trim().toLowerCase();
		return reports.filter((r) => {
			if (tab !== "all" && r.status !== tab) return false;
			if (!q) return true;
			return r.reportedUser.toLowerCase().includes(q) || r.reason.toLowerCase().includes(q) || r.reporterName.toLowerCase().includes(q) || r.reportedCode.toLowerCase().includes(q);
		});
	}, [
		reports,
		tab,
		localSearch,
		globalSearch
	]);
	const reasonTone = (reason) => {
		if (reason === "Harassment" || reason === "Hate Speech") return "danger";
		if (reason === "Impersonation") return "warning";
		return "info";
	};
	return /* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$5.jsx(KpiCard, {
						label: "Total Reports",
						value: reports.length.toLocaleString(),
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$5.jsx(Flag, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$5.jsx(KpiCard, {
						label: "Pending Review",
						value: pendingCount.toLocaleString(),
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$5.jsx(Clock, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$5.jsx(KpiCard, {
						label: "Users Banned",
						value: bannedCount.toLocaleString(),
						tone: "rose",
						icon: /* @__PURE__ */ import_jsx_runtime$5.jsx(ShieldBan, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$5.jsx(KpiCard, {
						label: "Dismissed",
						value: dismissedCount.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$5.jsx(CircleCheck, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime$5.jsx("div", {
					className: "flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20",
					children: [
						["all", "All Reports"],
						["pending", `Pending (${pendingCount})`],
						["under_review", `Under Review (${reviewCount})`],
						["actioned", "Actioned"],
						["dismissed", "Dismissed"]
					].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$5.jsx("button", {
						type: "button",
						onClick: () => setTab(id),
						className: `px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
						children: label
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$5.jsx("input", {
						type: "search",
						value: localSearch,
						onChange: (e) => setLocalSearch(e.target.value),
						placeholder: "Filter by user…",
						className: "h-9 px-3 rounded-xl bg-white/[0.05] border border-purple-400/20 text-xs text-white placeholder:text-purple-300/45 focus:border-pink-400 focus:outline-none w-44"
					}), /* @__PURE__ */ import_jsx_runtime$5.jsxs("button", {
						type: "button",
						onClick: () => exportToCsv("nexo-reports.csv", [
							"Reported User",
							"Code",
							"Reason",
							"Details",
							"Reporter",
							"Date",
							"Status"
						], filtered.map((r) => [
							r.reportedUser,
							r.reportedCode,
							r.reason,
							r.details,
							r.reporterName,
							r.dateLabel,
							r.status
						])),
						className: "h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ import_jsx_runtime$5.jsx(Download, { className: "w-3.5 h-3.5" }), "Export"]
					})]
				})]
			}),
			reports.length === 0 ? /* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
				className: "nexo-card rounded-2xl p-10 text-center",
				children: [/* @__PURE__ */ import_jsx_runtime$5.jsx("h3", {
					className: "text-base font-semibold text-white",
					children: "Moderation queue is clear (0 reports)"
				}), /* @__PURE__ */ import_jsx_runtime$5.jsx("p", {
					className: "text-sm text-purple-200/65 mt-1",
					children: "New reports submitted from your app will appear here live."
				})]
			}) : /* @__PURE__ */ import_jsx_runtime$5.jsx("div", {
				className: "nexo-card rounded-2xl overflow-hidden",
				children: /* @__PURE__ */ import_jsx_runtime$5.jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime$5.jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime$5.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime$5.jsxs("tr", {
							className: "text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]",
							children: [
								/* @__PURE__ */ import_jsx_runtime$5.jsx("th", {
									className: "py-3.5 px-5",
									children: "Reported User"
								}),
								/* @__PURE__ */ import_jsx_runtime$5.jsx("th", {
									className: "py-3.5 px-3",
									children: "Reason"
								}),
								/* @__PURE__ */ import_jsx_runtime$5.jsx("th", {
									className: "py-3.5 px-3",
									children: "Reporter"
								}),
								/* @__PURE__ */ import_jsx_runtime$5.jsx("th", {
									className: "py-3.5 px-3",
									children: "Date"
								}),
								/* @__PURE__ */ import_jsx_runtime$5.jsx("th", {
									className: "py-3.5 px-3",
									children: "Status"
								}),
								/* @__PURE__ */ import_jsx_runtime$5.jsx("th", {
									className: "py-3.5 px-5 text-right",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime$5.jsx("tbody", {
							className: "divide-y divide-white/[0.06] text-xs",
							children: filtered.map((r) => /* @__PURE__ */ import_jsx_runtime$5.jsxs("tr", {
								className: "hover:bg-white/[0.03] transition-colors",
								children: [
									/* @__PURE__ */ import_jsx_runtime$5.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
											className: "flex items-center gap-3 min-w-[160px]",
											children: [/* @__PURE__ */ import_jsx_runtime$5.jsx(AvatarBadge, {
												name: r.reportedUser,
												color: r.avatarColor,
												size: "sm"
											}), /* @__PURE__ */ import_jsx_runtime$5.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$5.jsx("p", {
												className: "text-sm font-medium text-white",
												children: r.reportedUser
											}), /* @__PURE__ */ import_jsx_runtime$5.jsx("p", {
												className: "text-[11px] text-purple-200/55 font-mono",
												children: r.reportedCode
											})] })]
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$5.jsxs("td", {
										className: "py-3 px-3 min-w-[200px]",
										children: [/* @__PURE__ */ import_jsx_runtime$5.jsx(StatusText, {
											label: r.reason,
											tone: reasonTone(r.reason)
										}), /* @__PURE__ */ import_jsx_runtime$5.jsx("p", {
											className: "text-[11px] text-purple-200/65 mt-1",
											children: r.details
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$5.jsxs("td", {
										className: "py-3 px-3 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime$5.jsx("p", {
											className: "text-white font-medium",
											children: r.reporterName
										}), /* @__PURE__ */ import_jsx_runtime$5.jsx("p", {
											className: "text-[11px] text-purple-200/55",
											children: r.reporterHandle
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime$5.jsx("td", {
										className: "py-3 px-3 text-purple-200/70 whitespace-nowrap",
										children: r.dateLabel
									}),
									/* @__PURE__ */ import_jsx_runtime$5.jsx("td", {
										className: "py-3 px-3",
										children: /* @__PURE__ */ import_jsx_runtime$5.jsx(StatusText, {
											label: r.status === "actioned" ? "Actioned" : r.status === "under_review" ? "Under Review" : r.status === "dismissed" ? "Dismissed" : "Pending",
											tone: r.status === "actioned" ? "success" : r.status === "under_review" ? "info" : r.status === "dismissed" ? "neutral" : "warning"
										})
									}),
									/* @__PURE__ */ import_jsx_runtime$5.jsx("td", {
										className: "py-3 px-5",
										children: /* @__PURE__ */ import_jsx_runtime$5.jsxs("div", {
											className: "flex items-center justify-end gap-1.5",
											children: [
												/* @__PURE__ */ import_jsx_runtime$5.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateReport(r.id, { status: "under_review" }),
													title: "Mark under review",
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/30 text-violet-200 font-medium cursor-pointer whitespace-nowrap",
													children: [/* @__PURE__ */ import_jsx_runtime$5.jsx(Eye, { className: "w-3 h-3" }), "Review"]
												}),
												/* @__PURE__ */ import_jsx_runtime$5.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateReport(r.id, { status: "actioned" }),
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 font-medium cursor-pointer whitespace-nowrap",
													children: [/* @__PURE__ */ import_jsx_runtime$5.jsx(Ban, { className: "w-3 h-3" }), "Ban"]
												}),
												/* @__PURE__ */ import_jsx_runtime$5.jsxs("button", {
													type: "button",
													onClick: () => void onUpdateReport(r.id, { status: "dismissed" }),
													className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-purple-100 font-medium cursor-pointer whitespace-nowrap",
													children: [/* @__PURE__ */ import_jsx_runtime$5.jsx(X, { className: "w-3 h-3" }), "Dismiss"]
												})
											]
										})
									})
								]
							}, r.id))
						})]
					})
				})
			})
		]
	});
}
var import_react$4, import_jsx_runtime$5;
function init_ReportsView() {
	return (init_ReportsView = __esmMin((() => {
		import_react$4 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_flag(), init_clock(), init_shield_ban(), init_circle_check(), init_download(), init_ban(), init_x(), init_eye();
		init_SharedUI();
		init_dataService();
		import_jsx_runtime$5 = require_jsx_runtime();
	})))();
}
// src/views/WithdrawView.tsx
function WithdrawView({ requests, globalSearch, onUpdateRequest }) {
	const [tab, setTab] = import_react$3.useState("all");
	const [selectedId, setSelectedId] = import_react$3.useState(null);
	const pendingAmount = requests.filter((r) => r.status === "pending").reduce((sum, r) => sum + (Number(r.amountUsd) || 0), 0);
	const kycPendingCount = requests.filter((r) => r.kycStatus === "pending").length;
	const approvedCount = requests.filter((r) => r.status === "approved").length;
	const totalPaid = requests.filter((r) => r.status === "approved").reduce((sum, r) => sum + (Number(r.amountUsd) || 0), 0);
	const filtered = import_react$3.useMemo(() => {
		const q = globalSearch.trim().toLowerCase();
		return requests.filter((r) => {
			if (tab === "kyc_pending" && r.kycStatus !== "pending") return false;
			if (tab !== "all" && tab !== "kyc_pending" && r.status !== tab) return false;
			if (!q) return true;
			return r.userName.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.userCode.toLowerCase().includes(q);
		});
	}, [
		requests,
		tab,
		globalSearch
	]);
	const selected = import_react$3.useMemo(() => {
		if (selectedId) {
			const match = requests.find((r) => r.id === selectedId);
			if (match) return match;
		}
		return filtered[0] || requests[0] || null;
	}, [
		selectedId,
		filtered,
		requests
	]);
	const handleKycAction = async (req, kycStatus) => {
		await onUpdateRequest(req.id, { kycStatus });
	};
	return /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$4.jsx(KpiCard, {
						label: "Pending Withdraws",
						value: `$${pendingAmount.toLocaleString()}`,
						tone: "pink",
						icon: /* @__PURE__ */ import_jsx_runtime$4.jsx(Wallet, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$4.jsx(KpiCard, {
						label: "KYC Pending",
						value: kycPendingCount.toLocaleString(),
						tone: "violet",
						icon: /* @__PURE__ */ import_jsx_runtime$4.jsx(ShieldAlert, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$4.jsx(KpiCard, {
						label: "Approved Requests",
						value: approvedCount.toLocaleString(),
						tone: "emerald",
						icon: /* @__PURE__ */ import_jsx_runtime$4.jsx(CircleCheck, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime$4.jsx(KpiCard, {
						label: "Total Paid",
						value: `$${totalPaid.toLocaleString()}`,
						tone: "gold",
						icon: /* @__PURE__ */ import_jsx_runtime$4.jsx(Coins, { className: "w-5 h-5" })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
				className: "nexo-card rounded-2xl px-5 py-4 flex items-center gap-4 border-pink-400/30",
				children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("div", {
					className: "w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime$4.jsx(ShieldAlert, { className: "w-5 h-5" })
				}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("h2", {
					className: "text-sm font-semibold text-white",
					children: "KYC required before withdraw"
				}), /* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
					className: "text-xs text-purple-200/70 mt-0.5",
					children: "Users must complete identity verification before any withdrawal can be approved. Approve KYC in the right panel to unlock payouts."
				})] })]
			}),
			requests.length === 0 ? /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
				className: "nexo-card rounded-2xl p-10 text-center",
				children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("h3", {
					className: "text-base font-semibold text-white",
					children: "No withdrawal requests yet (0 pending)"
				}), /* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
					className: "text-sm text-purple-200/65 mt-1",
					children: "Payout requests and KYC verifications submitted in your app will appear here live."
				})]
			}) : /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
				className: "grid grid-cols-1 xl:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
					className: "xl:col-span-8 nexo-card rounded-2xl overflow-hidden",
					children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("div", {
						className: "p-4 border-b border-white/[0.08] flex flex-wrap items-center gap-1.5",
						children: [
							["all", "All"],
							["pending", "Pending"],
							["approved", "Approved"],
							["rejected", "Rejected"],
							["kyc_pending", "KYC Pending"]
						].map(([id, label]) => /* @__PURE__ */ import_jsx_runtime$4.jsx("button", {
							type: "button",
							onClick: () => setTab(id),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${tab === id ? "nexo-btn-primary text-white" : "text-purple-200/70 hover:text-white"}`,
							children: label
						}, id))
					}), /* @__PURE__ */ import_jsx_runtime$4.jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ import_jsx_runtime$4.jsxs("table", {
							className: "w-full text-left border-collapse",
							children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime$4.jsxs("tr", {
								className: "text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.06]",
								children: [
									/* @__PURE__ */ import_jsx_runtime$4.jsx("th", {
										className: "py-3 px-4",
										children: "User"
									}),
									/* @__PURE__ */ import_jsx_runtime$4.jsx("th", {
										className: "py-3 px-3",
										children: "Amount"
									}),
									/* @__PURE__ */ import_jsx_runtime$4.jsx("th", {
										className: "py-3 px-3",
										children: "Method"
									}),
									/* @__PURE__ */ import_jsx_runtime$4.jsx("th", {
										className: "py-3 px-3",
										children: "KYC Status"
									}),
									/* @__PURE__ */ import_jsx_runtime$4.jsx("th", {
										className: "py-3 px-3",
										children: "Payout"
									}),
									/* @__PURE__ */ import_jsx_runtime$4.jsx("th", {
										className: "py-3 px-4 text-right",
										children: "Action"
									})
								]
							}) }), /* @__PURE__ */ import_jsx_runtime$4.jsx("tbody", {
								className: "divide-y divide-white/[0.06] text-xs",
								children: filtered.map((req) => {
									const isSelected = selected?.id === req.id;
									const canApprove = req.kycStatus === "verified";
									return /* @__PURE__ */ import_jsx_runtime$4.jsxs("tr", {
										onClick: () => setSelectedId(req.id),
										className: `cursor-pointer transition-colors ${isSelected ? "bg-pink-500/10" : "hover:bg-white/[0.03]"}`,
										children: [
											/* @__PURE__ */ import_jsx_runtime$4.jsx("td", {
												className: "py-3 px-4",
												children: /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
													className: "flex items-center gap-2.5 min-w-[140px]",
													children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(AvatarBadge, {
														name: req.userName,
														color: req.avatarColor,
														size: "sm"
													}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
															className: "text-sm font-medium text-white truncate",
															children: req.userName
														}), /* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
															className: "text-[11px] text-purple-200/55 truncate",
															children: req.email
														})]
													})]
												})
											}),
											/* @__PURE__ */ import_jsx_runtime$4.jsxs("td", {
												className: "py-3 px-3 font-mono font-semibold text-white tabular-nums whitespace-nowrap",
												children: ["$", req.amountUsd.toLocaleString()]
											}),
											/* @__PURE__ */ import_jsx_runtime$4.jsx("td", {
												className: "py-3 px-3 text-purple-100 whitespace-nowrap",
												children: req.method
											}),
											/* @__PURE__ */ import_jsx_runtime$4.jsx("td", {
												className: "py-3 px-3",
												children: /* @__PURE__ */ import_jsx_runtime$4.jsx(StatusText, {
													label: req.kycStatus === "verified" ? "Verified" : req.kycStatus === "rejected" ? "Rejected" : "Pending",
													tone: req.kycStatus === "verified" ? "success" : req.kycStatus === "rejected" ? "danger" : "warning"
												})
											}),
											/* @__PURE__ */ import_jsx_runtime$4.jsx("td", {
												className: "py-3 px-3",
												children: /* @__PURE__ */ import_jsx_runtime$4.jsx(StatusText, {
													label: req.status === "approved" ? "Approved" : req.status === "rejected" ? "Rejected" : "Pending",
													tone: req.status === "approved" ? "success" : req.status === "rejected" ? "danger" : "info"
												})
											}),
											/* @__PURE__ */ import_jsx_runtime$4.jsx("td", {
												className: "py-3 px-4",
												onClick: (e) => e.stopPropagation(),
												children: /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
													className: "flex items-center justify-end gap-1.5",
													children: [/* @__PURE__ */ import_jsx_runtime$4.jsxs("button", {
														type: "button",
														disabled: !canApprove || req.status === "approved",
														title: canApprove ? "Approve Withdrawal" : "Verify KYC first",
														onClick: () => void onUpdateRequest(req.id, { status: "approved" }),
														className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200 font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap",
														children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(Check, { className: "w-3 h-3" }), "Approve"]
													}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("button", {
														type: "button",
														onClick: () => void onUpdateRequest(req.id, { status: "rejected" }),
														className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 font-medium cursor-pointer whitespace-nowrap",
														children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(X, { className: "w-3 h-3" }), "Reject"]
													})]
												})
											})
										]
									}, req.id);
								})
							})]
						})
					})]
				}), selected && /* @__PURE__ */ import_jsx_runtime$4.jsxs("aside", {
					className: "xl:col-span-4 nexo-card rounded-2xl p-5 space-y-4 sticky top-24",
					children: [
						/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("h3", {
								className: "text-base font-semibold font-display text-white",
								children: "KYC Verification"
							}), /* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
								className: "text-xs text-purple-200/60",
								children: "Selected user documents"
							})] }), /* @__PURE__ */ import_jsx_runtime$4.jsx(StatusText, {
								label: selected.kycStatus === "verified" ? "Verified" : selected.kycStatus === "rejected" ? "Rejected" : "Pending",
								tone: selected.kycStatus === "verified" ? "success" : selected.kycStatus === "rejected" ? "danger" : "warning"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
							className: "flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]",
							children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(AvatarBadge, {
								name: selected.userName,
								color: selected.avatarColor,
								size: "md"
							}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
									className: "text-sm font-semibold text-white truncate",
									children: selected.userName
								}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("p", {
									className: "text-xs text-purple-200/60 truncate",
									children: [
										selected.handle,
										" · ID: ",
										selected.userCode
									]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$4.jsx("dl", {
							className: "space-y-2 text-xs",
							children: [
								["Full Name", selected.userName],
								["Email", selected.email],
								["Date of Birth", selected.dob],
								["Country", selected.country],
								["ID Type", selected.idType],
								["ID Number", selected.idNumberMasked]
							].map(([label, val]) => /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
								className: "flex items-center justify-between gap-2 py-1 border-b border-white/[0.05]",
								children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("dt", {
									className: "text-purple-200/60",
									children: label
								}), /* @__PURE__ */ import_jsx_runtime$4.jsx("dd", {
									className: "text-white font-medium text-right font-mono",
									children: val
								})]
							}, label))
						}),
						/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
									className: "text-[11px] font-medium text-purple-200/70",
									children: "ID Card Front"
								}),
								/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
									className: "rounded-xl p-4 bg-gradient-to-br from-slate-100/95 via-purple-100/90 to-pink-100/85 text-slate-900 border border-white/40 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(AvatarBadge, {
											name: selected.userName,
											color: selected.avatarColor,
											size: "md"
										}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
													className: "text-[10px] font-bold tracking-wider text-purple-900 uppercase",
													children: selected.idType
												}),
												/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
													className: "text-xs font-bold truncate",
													children: selected.userName
												}),
												/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
													className: "text-[11px] font-mono text-slate-700",
													children: selected.idNumberMasked
												})
											]
										})]
									}), /* @__PURE__ */ import_jsx_runtime$4.jsx(CreditCard, { className: "w-6 h-6 text-purple-700/70 shrink-0" })]
								}),
								/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
										className: "rounded-xl p-3 bg-white/[0.06] border border-purple-400/20 text-center",
										children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
											className: "text-[10px] text-purple-200/60 mb-1",
											children: "ID Card Back"
										}), /* @__PURE__ */ import_jsx_runtime$4.jsx("div", {
											className: "h-12 rounded-lg bg-slate-200/90 flex items-center justify-center",
											children: /* @__PURE__ */ import_jsx_runtime$4.jsx("div", { className: "w-20 h-4 bg-[repeating-linear-gradient(90deg,#1e1b4b_0px,#1e1b4b_2px,transparent_2px,transparent_4px)]" })
										})]
									}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
										className: "rounded-xl p-3 bg-white/[0.06] border border-purple-400/20 text-center",
										children: [/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
											className: "text-[10px] text-purple-200/60 mb-1",
											children: "Selfie Match"
										}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
											className: "h-12 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center gap-1.5 text-emerald-300 text-xs font-semibold",
											children: [
												/* @__PURE__ */ import_jsx_runtime$4.jsx(UserCheck, { className: "w-4 h-4" }),
												selected.selfieConfidence,
												"%"
											]
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
							className: "rounded-xl bg-emerald-500/10 border border-emerald-400/25 px-3 py-2 flex items-center gap-2 text-xs text-emerald-200",
							children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(ShieldCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$4.jsxs("span", { children: [
								"Selfie match score: ",
								selected.selfieConfidence,
								"% confidence"
							] })]
						}),
						/* @__PURE__ */ import_jsx_runtime$4.jsxs("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime$4.jsxs("button", {
								type: "button",
								onClick: () => void handleKycAction(selected, "verified"),
								className: "h-10 nexo-btn-primary rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(ShieldCheck, { className: "w-4 h-4" }), "Approve KYC"]
							}), /* @__PURE__ */ import_jsx_runtime$4.jsxs("button", {
								type: "button",
								onClick: () => void handleKycAction(selected, "rejected"),
								className: "h-10 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-xs font-semibold text-rose-200 inline-flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime$4.jsx(X, { className: "w-4 h-4" }), "Reject KYC"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$4.jsx("p", {
							className: "text-[11px] text-center text-purple-200/55",
							children: "KYC approval unlocks withdrawal approval for this user."
						})
					]
				})]
			})
		]
	});
}
var import_react$3, import_jsx_runtime$4;
function init_WithdrawView() {
	return (init_WithdrawView = __esmMin((() => {
		import_react$3 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_wallet(), init_shield_alert(), init_circle_check(), init_coins(), init_check(), init_x(), init_shield_check(), init_credit_card(), init_user_check();
		init_SharedUI();
		import_jsx_runtime$4 = require_jsx_runtime();
	})))();
}
// src/components/FirebaseConfigPanel.tsx
function FirebaseConfigPanel({ compact = false }) {
	const [rawConfig, setRawConfig] = import_react$2.useState("");
	const [databaseId, setDatabaseId] = import_react$2.useState(isUsingCustomFirebaseConfig() ? firebaseConfig.firestoreDatabaseId || "(default)" : "(default)");
	const [error, setError] = import_react$2.useState("");
	const [success, setSuccess] = import_react$2.useState("");
	const isTargetConnected = firebaseConfig.projectId === TARGET_PROJECT_ID;
	const usingCustom = isUsingCustomFirebaseConfig();
	const handleApply = (e) => {
		e.preventDefault();
		setError("");
		setSuccess("");
		try {
			const parsed = parseFirebaseConfigInput(rawConfig, databaseId);
			saveCustomFirebaseConfig(parsed);
			setSuccess(`Saved config for "${parsed.projectId}" (DB: ${parsed.firestoreDatabaseId}). Reloading to connect…`);
			window.setTimeout(() => {
				window.location.reload();
			}, 650);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Invalid firebaseConfig.");
		}
	};
	const handleReset = () => {
		clearCustomFirebaseConfig();
		window.location.reload();
	};
	return /* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
		className: `${compact ? "rounded-2xl p-4 sm:p-5 bg-[#12062a]/85 backdrop-blur-xl border border-purple-400/30" : "rounded-xl p-4 bg-white/[0.03] border border-purple-400/25"} space-y-3.5`,
		children: [/* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
			className: "flex flex-wrap items-start justify-between gap-2.5",
			children: [/* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
				className: "flex items-start gap-2.5 min-w-0",
				children: [/* @__PURE__ */ import_jsx_runtime$3.jsx("div", {
					className: "w-8 h-8 rounded-lg bg-pink-500/20 border border-pink-400/35 flex items-center justify-center text-pink-300 shrink-0 mt-0.5",
					children: /* @__PURE__ */ import_jsx_runtime$3.jsx(Database, { className: "w-4 h-4" })
				}), /* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime$3.jsxs("h3", {
						className: "text-xs sm:text-sm font-semibold text-white",
						children: [
							"Connect Firebase Project (",
							/* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
								className: "font-mono text-pink-300",
								children: TARGET_PROJECT_ID
							}),
							")"
						]
					}), /* @__PURE__ */ import_jsx_runtime$3.jsxs("p", {
						className: "text-[11px] text-purple-200/65 mt-0.5 leading-relaxed",
						children: [
							"Current:",
							" ",
							/* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
								className: "font-mono text-white",
								children: firebaseConfig.projectId
							}),
							" · DB:",
							" ",
							/* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
								className: "font-mono text-white",
								children: firebaseConfig.firestoreDatabaseId || "(default)"
							})
						]
					})]
				})]
			}), /* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
				className: `px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${isTargetConnected ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/35" : "bg-amber-500/15 text-amber-200 border-amber-400/35"}`,
				children: isTargetConnected ? "Connected" : "Switch Needed"
			})]
		}), /* @__PURE__ */ import_jsx_runtime$3.jsxs("form", {
			onSubmit: handleApply,
			className: "space-y-3",
			noValidate: true,
			children: [
				/* @__PURE__ */ import_jsx_runtime$3.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$3.jsxs("label", {
					htmlFor: compact ? "login-fb-config" : "settings-fb-config",
					className: "block text-[11px] font-medium text-purple-200/80 mb-1",
					children: [
						"Paste ",
						/* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
							className: "font-mono text-white",
							children: "firebaseConfig"
						}),
						" from Firebase Console"
					]
				}), /* @__PURE__ */ import_jsx_runtime$3.jsx("textarea", {
					id: compact ? "login-fb-config" : "settings-fb-config",
					rows: compact ? 5 : 6,
					value: rawConfig,
					onChange: (e) => setRawConfig(e.target.value),
					placeholder: SAMPLE_PLACEHOLDER,
					spellCheck: false,
					className: "w-full p-3 rounded-xl bg-[#0d0420] border border-purple-400/25 focus:border-pink-400 focus:outline-none text-[11px] font-mono text-purple-100 placeholder:text-purple-300/30 leading-relaxed"
				})] }),
				/* @__PURE__ */ import_jsx_runtime$3.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$3.jsxs("label", {
					htmlFor: compact ? "login-fb-db" : "settings-fb-db",
					className: "block text-[11px] font-medium text-purple-200/80 mb-1",
					children: [
						"Firestore Database ID (usually ",
						/* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
							className: "font-mono text-white",
							children: "(default)"
						}),
						")"
					]
				}), /* @__PURE__ */ import_jsx_runtime$3.jsx("input", {
					id: compact ? "login-fb-db" : "settings-fb-db",
					type: "text",
					value: databaseId,
					onChange: (e) => setDatabaseId(e.target.value),
					placeholder: "(default)",
					className: "w-full h-9 px-3 rounded-xl bg-[#0d0420] border border-purple-400/25 focus:border-pink-400 focus:outline-none text-xs font-mono text-white placeholder:text-purple-300/35"
				})] }),
				error && /* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
					role: "alert",
					className: "rounded-xl bg-rose-500/15 border border-rose-400/45 px-3 py-2 text-[11px] text-rose-100 flex items-start gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$3.jsx(CircleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$3.jsx("span", {
						className: "break-words",
						children: error
					})]
				}),
				success && /* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
					role: "status",
					className: "rounded-xl bg-emerald-500/15 border border-emerald-400/45 px-3 py-2 text-[11px] text-emerald-100 flex items-start gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime$3.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$3.jsx("span", { children: success })]
				}),
				/* @__PURE__ */ import_jsx_runtime$3.jsxs("div", {
					className: "flex flex-wrap items-center justify-end gap-2",
					children: [usingCustom && /* @__PURE__ */ import_jsx_runtime$3.jsxs("button", {
						type: "button",
						onClick: handleReset,
						className: "h-9 px-3 inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-purple-100 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime$3.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), "Reset Default"]
					}), /* @__PURE__ */ import_jsx_runtime$3.jsxs("button", {
						type: "submit",
						className: "h-9 px-4 nexo-btn-primary inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime$3.jsx(Check, { className: "w-3.5 h-3.5" }), "Apply Firebase Config"]
					})]
				})
			]
		})]
	});
}
var import_react$2, import_jsx_runtime$3, SAMPLE_PLACEHOLDER;
function init_FirebaseConfigPanel() {
	return (init_FirebaseConfigPanel = __esmMin((() => {
		import_react$2 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_database(), init_circle_check(), init_circle_alert(), init_rotate_ccw(), init_check();
		init_firebase();
		import_jsx_runtime$3 = require_jsx_runtime();
		SAMPLE_PLACEHOLDER = `const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "nexo-live-22916.firebaseapp.com",
  projectId: "nexo-live-22916",
  storageBucket: "nexo-live-22916.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};`;
	})))();
}
// src/views/SettingsView.tsx
function SettingsView({ settings, onSaveSettings, onResetAllData, resettingAll }) {
	const [form, setForm] = import_react$1.useState(settings);
	const [saving, setSaving] = import_react$1.useState(false);
	const [confirmResetOpen, setConfirmResetOpen] = import_react$1.useState(false);
	const [copiedKey, setCopiedKey] = import_react$1.useState(null);
	import_react$1.useEffect(() => {
		setForm(settings);
	}, [settings]);
	const handleSave = async (e) => {
		e.preventDefault();
		setSaving(true);
		try {
			await onSaveSettings(form);
		} finally {
			setSaving(false);
		}
	};
	const handleToggleMaintenance = async (next) => {
		const updated = {
			...form,
			maintenanceMode: next
		};
		setForm(updated);
		await onSaveSettings(updated);
	};
	const copyValue = async (key, val) => {
		try {
			await navigator.clipboard.writeText(val);
			setCopiedKey(key);
			window.setTimeout(() => setCopiedKey(null), 1800);
		} catch {}
	};
	const authConsoleUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`;
	return /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
				className: "grid grid-cols-1 xl:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("form", {
					onSubmit: handleSave,
					className: "xl:col-span-7 nexo-card rounded-2xl p-5 sm:p-6 space-y-5",
					children: [
						/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("div", {
									className: "w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0",
									children: /* @__PURE__ */ import_jsx_runtime$2.jsx(SlidersVertical, { className: "w-5 h-5" })
								}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("h2", {
									className: "text-base font-semibold font-display text-white",
									children: "General Settings"
								}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
									className: "text-xs text-purple-200/60",
									children: "Configure the core information for your platform."
								})] })]
							}), /* @__PURE__ */ import_jsx_runtime$2.jsx("span", {
								className: "text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full whitespace-nowrap",
								children: "Firestore Synced"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime$2.jsx("label", {
										className: "block text-xs font-medium text-purple-200/80 mb-1.5",
										children: "App Name"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsx("input", {
										required: true,
										maxLength: 30,
										value: form.appName,
										onChange: (e) => setForm({
											...form,
											appName: e.target.value
										}),
										className: "w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsxs("p", {
										className: "text-[11px] text-purple-200/50 mt-1",
										children: [
											"Shown across the admin panel and app (",
											form.appName.length,
											"/30)."
										]
									})
								] }),
								/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime$2.jsx("label", {
										className: "block text-xs font-medium text-purple-200/80 mb-1.5",
										children: "Admin Email"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsx("input", {
										required: true,
										type: "email",
										value: form.adminEmail,
										onChange: (e) => setForm({
											...form,
											adminEmail: e.target.value
										}),
										className: "w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
										className: "text-[11px] text-purple-200/50 mt-1",
										children: "Used for system alerts and primary admin contact."
									})
								] }),
								/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime$2.jsx("label", {
										className: "block text-xs font-medium text-purple-200/80 mb-1.5",
										children: "Coin Rate (Coins per 1 USD)"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsx("input", {
										required: true,
										type: "number",
										min: 1,
										max: 1e5,
										value: form.coinRatePerUsd,
										onChange: (e) => setForm({
											...form,
											coinRatePerUsd: Number(e.target.value)
										}),
										className: "w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-amber-300 font-mono"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsxs("p", {
										className: "text-[11px] text-purple-200/50 mt-1",
										children: [
											"1 USD = ",
											form.coinRatePerUsd,
											" Coins"
										]
									})
								] }),
								/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime$2.jsx("label", {
										className: "block text-xs font-medium text-purple-200/80 mb-1.5",
										children: "Withdraw Minimum (USD)"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsx("input", {
										required: true,
										type: "number",
										min: 1,
										max: 1e4,
										value: form.withdrawMinimumUsd,
										onChange: (e) => setForm({
											...form,
											withdrawMinimumUsd: Number(e.target.value)
										}),
										className: "w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white font-mono"
									}),
									/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
										className: "text-[11px] text-purple-200/50 mt-1",
										children: "Minimum payout amount allowed."
									})
								] }),
								/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "Support Email"
								}), /* @__PURE__ */ import_jsx_runtime$2.jsx("input", {
									required: true,
									type: "email",
									value: form.supportEmail,
									onChange: (e) => setForm({
										...form,
										supportEmail: e.target.value
									}),
									className: "w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
								})] }),
								/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("label", {
									className: "block text-xs font-medium text-purple-200/80 mb-1.5",
									children: "App Timezone"
								}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("select", {
									value: form.timezone,
									onChange: (e) => setForm({
										...form,
										timezone: e.target.value
									}),
									className: "w-full h-10 px-3.5 rounded-xl bg-[#1a0b36] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white",
									children: [
										/* @__PURE__ */ import_jsx_runtime$2.jsx("option", {
											value: "UTC +05:00 (PKT)",
											children: "UTC +05:00 (PKT)"
										}),
										/* @__PURE__ */ import_jsx_runtime$2.jsx("option", {
											value: "UTC +05:30 (IST)",
											children: "UTC +05:30 (IST)"
										}),
										/* @__PURE__ */ import_jsx_runtime$2.jsx("option", {
											value: "UTC +00:00 (GMT)",
											children: "UTC +00:00 (GMT)"
										}),
										/* @__PURE__ */ import_jsx_runtime$2.jsx("option", {
											value: "UTC +04:00 (GST)",
											children: "UTC +04:00 (GST)"
										}),
										/* @__PURE__ */ import_jsx_runtime$2.jsx("option", {
											value: "UTC -05:00 (EST)",
											children: "UTC -05:00 (EST)"
										})
									]
								})] })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
							className: "pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("p", {
								className: "text-[11px] text-purple-200/55",
								children: ["Last updated by ", /* @__PURE__ */ import_jsx_runtime$2.jsx("span", {
									className: "text-purple-100",
									children: settings.updatedBy
								})]
							}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("button", {
									type: "button",
									onClick: () => setForm(settings),
									className: "h-9 px-4 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer",
									children: "Reset Form"
								}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("button", {
									type: "submit",
									disabled: saving,
									className: "h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
									children: [/* @__PURE__ */ import_jsx_runtime$2.jsx(Check, { className: "w-3.5 h-3.5" }), saving ? "Saving…" : "Save Changes"]
								})]
							})]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
					className: "xl:col-span-5 space-y-5",
					children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("section", {
						className: "nexo-card rounded-2xl p-5 sm:p-6 space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("div", {
										className: "w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center text-white shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime$2.jsx(Wrench, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("h2", {
										className: "text-base font-semibold font-display text-white",
										children: "Maintenance Mode"
									}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
										className: "text-xs text-purple-200/60",
										children: "Temporarily pause user access."
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime$2.jsx(ToggleSwitch, {
									checked: form.maintenanceMode,
									onChange: (next) => void handleToggleMaintenance(next),
									label: "Toggle Maintenance Mode"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "rounded-xl p-4 bg-white/[0.04] border border-purple-400/20 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
									className: "text-sm font-semibold text-white",
									children: form.maintenanceMode ? "App is under maintenance" : "Platform is live"
								}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
									className: "text-xs text-purple-200/65 mt-0.5",
									children: form.maintenanceMode ? "Only authorized admins can sign in." : "All live streams and user features are active."
								})] }), /* @__PURE__ */ import_jsx_runtime$2.jsx("span", {
									className: `px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase shrink-0 ${form.maintenanceMode ? "bg-amber-500/20 text-amber-200 border border-amber-400/40" : "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"}`,
									children: form.maintenanceMode ? "PAUSED" : "LIVE"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "flex items-center justify-between text-xs pt-1",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("span", {
									className: "text-purple-200/75",
									children: "Show maintenance notice banner"
								}), /* @__PURE__ */ import_jsx_runtime$2.jsx(ToggleSwitch, {
									checked: form.showMaintenanceNotice,
									onChange: (next) => setForm({
										...form,
										showMaintenanceNotice: next
									}),
									label: "Show maintenance notice"
								})]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("section", {
						className: "nexo-card rounded-2xl p-5 border-rose-500/35 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "flex items-center gap-2.5 text-rose-300 font-semibold text-sm",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsx(TriangleAlert, { className: "w-4 h-4" }), "Reset All Data to 0"]
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
								className: "text-xs text-purple-200/70",
								children: "Permanently delete all stored records (users, hosts, agencies, coin sellers, gifts, packages, banners, reports, withdraws, activity) so every counter starts clean at 0."
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("button", {
									type: "button",
									onClick: () => setConfirmResetOpen(true),
									disabled: resettingAll,
									className: "h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-semibold text-rose-100 cursor-pointer disabled:opacity-50",
									children: [/* @__PURE__ */ import_jsx_runtime$2.jsx(Trash2, { className: "w-3.5 h-3.5" }), resettingAll ? "Clearing…" : "Clear All Firestore Data"]
								}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("a", {
									href: authConsoleUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-purple-100",
									children: ["Firebase Auth Console", /* @__PURE__ */ import_jsx_runtime$2.jsx(ExternalLink, { className: "w-3.5 h-3.5" })]
								})]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime$2.jsxs("section", {
				className: "nexo-card rounded-2xl p-5 sm:p-6 space-y-4 border-pink-400/30",
				children: [
					/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
						className: "flex items-start justify-between gap-3 flex-wrap",
						children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("div", {
								className: "w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0",
								children: /* @__PURE__ */ import_jsx_runtime$2.jsx(Radio, { className: "w-5 h-5" })
							}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("h2", {
								className: "text-base font-semibold font-display text-white",
								children: "Connect Your Mobile / Client App"
							}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
								className: "text-xs text-purple-200/65",
								children: "Connect your app to the same Firebase project and database ID below. Active gifts, coin packages, and banners uploaded here sync instantly."
							})] })]
						}), /* @__PURE__ */ import_jsx_runtime$2.jsx("span", {
							className: "text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full whitespace-nowrap",
							children: "Real-Time Sync Live"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime$2.jsx("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-3",
						children: [{
							key: "project",
							label: "Firebase Project ID",
							value: firebaseConfig.projectId
						}, {
							key: "database",
							label: "Firestore Database ID",
							value: firebaseConfig.firestoreDatabaseId || "(default)"
						}].map((item) => /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
							className: "rounded-xl p-3.5 bg-white/[0.04] border border-purple-400/20 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
									className: "text-[11px] text-purple-200/60",
									children: item.label
								}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
									className: "text-xs font-mono text-white mt-0.5 truncate",
									children: item.value
								})]
							}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("button", {
								type: "button",
								onClick: () => void copyValue(item.key, item.value),
								className: "h-8 px-2.5 inline-flex items-center gap-1 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-[11px] font-medium text-purple-100 cursor-pointer shrink-0",
								children: [copiedKey === item.key ? /* @__PURE__ */ import_jsx_runtime$2.jsx(Check, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ import_jsx_runtime$2.jsx(Copy, { className: "w-3 h-3" }), copiedKey === item.key ? "Copied" : "Copy"]
							})]
						}, item.key))
					}),
					/* @__PURE__ */ import_jsx_runtime$2.jsx(FirebaseConfigPanel, {}),
					/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
						className: "rounded-xl p-4 bg-[#100622] border border-purple-400/20 text-xs space-y-1.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
								className: "font-semibold text-pink-200",
								children: "Public Read Collections (Active items sync live to your app):"
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
								className: "font-mono text-[11px] text-purple-100/85",
								children: "• gifts — query where(\"active\", \"==\", true)"
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
								className: "font-mono text-[11px] text-purple-100/85",
								children: "• coinPackages — query where(\"active\", \"==\", true)"
							}),
							/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
								className: "font-mono text-[11px] text-purple-100/85",
								children: "• banners — query where(\"active\", \"==\", true)"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime$2.jsxs("section", {
				className: "nexo-card rounded-2xl p-5 sm:p-6 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
					className: "flex items-start justify-between gap-3 flex-wrap",
					children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("div", {
							className: "w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center text-violet-200 shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime$2.jsx(ShieldCheck, { className: "w-5 h-5" })
						}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("h2", {
							className: "text-base font-semibold font-display text-white",
							children: "Sole Authorized Super Admin"
						}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
							className: "text-xs text-purple-200/60",
							children: "Access to NEXO Live Admin Panel and all writes are strictly restricted to one verified account."
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime$2.jsx("span", {
						className: "text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full whitespace-nowrap",
						children: "Single-Admin Lock"
					})]
				}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
					className: "rounded-xl p-4 bg-white/[0.04] border border-pink-400/30 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
						className: "text-sm font-semibold text-white font-mono",
						children: BOOTSTRAP_SUPER_ADMIN_EMAIL
					}), /* @__PURE__ */ import_jsx_runtime$2.jsx("p", {
						className: "text-xs text-purple-200/65 mt-0.5",
						children: "Role: Super Admin · Verified Email Required · All other accounts cannot write or view admin data."
					})] }), /* @__PURE__ */ import_jsx_runtime$2.jsxs("a", {
						href: authConsoleUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-purple-100 whitespace-nowrap",
						children: ["Manage Password in Firebase", /* @__PURE__ */ import_jsx_runtime$2.jsx(ExternalLink, { className: "w-3.5 h-3.5" })]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime$2.jsx(Modal, {
				open: confirmResetOpen,
				title: "Reset All Data to 0?",
				subtitle: "This will permanently delete all documents across your NEXO Live collections in Firestore.",
				onClose: () => setConfirmResetOpen(false),
				children: /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime$2.jsxs("p", {
						className: "text-xs text-purple-100/80 leading-relaxed",
						children: [
							"Every user, host, agency, coin seller, gift, coin package, banner, report, withdrawal request, and notification in Firestore will be deleted so everything starts cleanly at ",
							/* @__PURE__ */ import_jsx_runtime$2.jsx("strong", { children: "0" }),
							". Your admin login will remain intact."
						]
					}), /* @__PURE__ */ import_jsx_runtime$2.jsxs("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime$2.jsx("button", {
							type: "button",
							onClick: () => setConfirmResetOpen(false),
							className: "h-9 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-purple-100 cursor-pointer",
							children: "Cancel"
						}), /* @__PURE__ */ import_jsx_runtime$2.jsx("button", {
							type: "button",
							disabled: resettingAll,
							onClick: async () => {
								await onResetAllData();
								setConfirmResetOpen(false);
							},
							className: "h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white cursor-pointer disabled:opacity-50",
							children: resettingAll ? "Deleting…" : "Yes, Reset Everything to 0"
						})]
					})]
				})
			})
		]
	});
}
var import_react$1, import_jsx_runtime$2;
function init_SettingsView() {
	return (init_SettingsView = __esmMin((() => {
		import_react$1 = /* @__PURE__ */ __toESM(require_react(), 1);
		init_sliders_vertical(), init_wrench(), init_triangle_alert(), init_check(), init_shield_check(), init_external_link(), init_trash_2(), init_copy(), init_radio();
		init_SharedUI();
		init_FirebaseConfigPanel();
		init_firebase();
		import_jsx_runtime$2 = require_jsx_runtime();
	})))();
}
// src/App.tsx
function upsertById(items, next, prepend = true) {
	const without = items.filter((item) => item.id !== next.id);
	return prepend ? [next, ...without] : [...without, next];
}
function NexoAdminApp() {
	const [authReady, setAuthReady] = import_react.useState(false);
	const [currentUser, setCurrentUser] = import_react.useState(null);
	const [adminAllowed, setAdminAllowed] = import_react.useState(false);
	const [adminRole, setAdminRole] = import_react.useState("admin");
	const [blockedReason, setBlockedReason] = import_react.useState(null);
	const [section, setSection] = import_react.useState("dashboard");
	const [globalSearch, setGlobalSearch] = import_react.useState("");
	const [data, setData] = import_react.useState(EMPTY_DATASET);
	const [loadingData, setLoadingData] = import_react.useState(false);
	const [refreshing, setRefreshing] = import_react.useState(false);
	const [resettingAll, setResettingAll] = import_react.useState(false);
	const [syncPermissionError, setSyncPermissionError] = import_react.useState(false);
	const [copiedRules, setCopiedRules] = import_react.useState(false);
	const [syncKey, setSyncKey] = import_react.useState(0);
	const [toasts, setToasts] = import_react.useState([]);
	const [coinTarget, setCoinTarget] = import_react.useState(null);
	const [coinAmount, setCoinAmount] = import_react.useState(1e3);
	const [savingCoins, setSavingCoins] = import_react.useState(false);
	const pushToast = import_react.useCallback((text, tone = "success") => {
		const id = `${Date.now()}-${Math.random()}`;
		setToasts((prev) => [...prev.slice(-3), {
			id,
			text,
			tone
		}]);
		window.setTimeout(() => {
			setToasts((prev) => prev.filter((t) => t.id !== id));
		}, 3600);
	}, []);
	const loadDataset = import_react.useCallback(async (isManualRefresh = false) => {
		if (isManualRefresh) setRefreshing(true);
		else setLoadingData(true);
		try {
			const result = await fetchAllAdminData();
			setData(result);
			setSyncPermissionError(false);
			if (isManualRefresh) pushToast("Synced latest data from Firestore.");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "";
			if (msg.includes("permission-denied") || msg.includes("Missing or insufficient permissions")) setSyncPermissionError(true);
			else {
				console.error(err);
				pushToast("Could not load data. Verify Firestore rules are published.", "error");
			}
		} finally {
			setLoadingData(false);
			setRefreshing(false);
		}
	}, [pushToast]);
	const evaluateUser = import_react.useCallback(async (user) => {
		if (!user) {
			setCurrentUser(null);
			setAdminAllowed(false);
			setBlockedReason(null);
			setData(EMPTY_DATASET);
			setAuthReady(true);
			return;
		}
		setCurrentUser(user);
		const check = await verifyAdminAccess(user);
		if (check.allowed) {
			setAdminAllowed(true);
			setAdminRole(check.role);
			setBlockedReason(null);
		} else {
			setAdminAllowed(false);
			setBlockedReason(check.reason);
			setData(EMPTY_DATASET);
		}
		setAuthReady(true);
	}, []);
	import_react.useEffect(() => {
		return onAuthStateChanged(auth, (user) => {
			evaluateUser(user);
		});
	}, [evaluateUser]);
	import_react.useEffect(() => {
		if (!authReady || !adminAllowed || !currentUser) return;
		setLoadingData(true);
		setSyncPermissionError(false);
		const unsub = subscribeAdminCollections((patch) => {
			setData((prev) => ({
				...prev,
				...patch
			}));
			setSyncPermissionError(false);
			setLoadingData(false);
		}, (err) => {
			const code = err?.code || "";
			setLoadingData(false);
			if (code === "permission-denied") {
				setSyncPermissionError(true);
				return;
			}
			pushToast("Live sync error. Check Firestore rules in Firebase Console.", "error");
		});
		return () => unsub();
	}, [
		authReady,
		adminAllowed,
		currentUser,
		syncKey,
		pushToast
	]);
	const handleRecheckVerification = async () => {
		if (!auth.currentUser) return;
		await auth.currentUser.reload();
		await evaluateUser(auth.currentUser);
	};
	const handleResetAllData = async () => {
		setResettingAll(true);
		try {
			const removed = await clearAllFirestoreData();
			setData(EMPTY_DATASET);
			pushToast(`Cleared ${removed} record(s). Everything is now 0.`);
		} catch (err) {
			console.error(err);
			pushToast("Failed to clear Firestore data. Check permissions.", "error");
		} finally {
			setResettingAll(false);
		}
	};
	const pendingCounts = import_react.useMemo(() => ({
		hosts: data.hosts.filter((h) => h.status === "pending").length,
		agencies: data.agencies.filter((a) => a.status === "pending").length,
		reports: data.reports.filter((r) => r.status === "pending").length,
		withdraw: data.withdrawRequests.filter((w) => w.status === "pending").length
	}), [
		data.hosts,
		data.agencies,
		data.reports,
		data.withdrawRequests
	]);
	const totalRevenueUsd = import_react.useMemo(() => {
		const fromPkgs = data.coinPackages.reduce((sum, p) => sum + (Number(p.salesCount) || 0) * (Number(p.priceUsd) || 0), 0);
		const fromHosts = data.hosts.reduce((sum, h) => sum + (Number(h.earnings) || 0), 0);
		return Math.round(fromPkgs + fromHosts);
	}, [data.coinPackages, data.hosts]);
	const totalCoinsPool = import_react.useMemo(() => {
		return data.users.reduce((sum, u) => sum + (Number(u.coins) || 0), 0) + data.coinSellers.reduce((sum, s) => sum + (Number(s.coinsBalance) || 0), 0);
	}, [data.users, data.coinSellers]);
	const handleConfirmAddCoins = async (e) => {
		e.preventDefault();
		if (!coinTarget) return;
		const delta = Math.max(1, Math.floor(Number(coinAmount) || 0));
		setSavingCoins(true);
		try {
			if (coinTarget.kind === "user") {
				const nextCoins = (coinTarget.record.coins || 0) + delta;
				await updateDocumentRecord("users", coinTarget.record.id, { coins: nextCoins });
				setData((prev) => ({
					...prev,
					users: prev.users.map((u) => u.id === coinTarget.record.id ? {
						...u,
						coins: nextCoins
					} : u)
				}));
				pushToast(`Added ${delta.toLocaleString()} coins to ${coinTarget.record.displayName}.`);
			} else {
				const nextBalance = (coinTarget.record.coinsBalance || 0) + delta;
				await updateDocumentRecord("coinSellers", coinTarget.record.id, { coinsBalance: nextBalance });
				setData((prev) => ({
					...prev,
					coinSellers: prev.coinSellers.map((s) => s.id === coinTarget.record.id ? {
						...s,
						coinsBalance: nextBalance
					} : s)
				}));
				pushToast(`Added ${delta.toLocaleString()} coins to seller ${coinTarget.record.name}.`);
			}
			setCoinTarget(null);
		} finally {
			setSavingCoins(false);
		}
	};
	if (!authReady) return /* @__PURE__ */ import_jsx_runtime$1.jsx("div", {
		className: "min-h-screen nexo-login-bg flex items-center justify-center",
		children: /* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
			className: "flex flex-col items-center gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime$1.jsx("div", { className: "w-10 h-10 rounded-full border-2 border-pink-500/30 border-t-pink-400 animate-spin" }), /* @__PURE__ */ import_jsx_runtime$1.jsx("p", {
				className: "text-xs text-purple-200/70",
				children: "Checking admin session…"
			})]
		})
	});
	if (!currentUser || !adminAllowed) return /* @__PURE__ */ import_jsx_runtime$1.jsx(LoginView, {
		blockedUser: currentUser && !adminAllowed ? currentUser : null,
		blockedReason,
		onRecheckVerification: handleRecheckVerification
	});
	return /* @__PURE__ */ import_jsx_runtime$1.jsxs(import_jsx_runtime$1.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime$1.jsxs(AdminShell, {
			activeSection: section,
			onSelectSection: setSection,
			user: currentUser,
			role: adminRole,
			globalSearch,
			onGlobalSearchChange: setGlobalSearch,
			activity: data.activity,
			onMarkAllRead: () => {
				markAllActivityRead(data.activity).then(() => {
					setData((prev) => ({
						...prev,
						activity: prev.activity.map((a) => ({
							...a,
							read: true
						}))
					}));
				});
			},
			onRefresh: () => void loadDataset(true),
			refreshing,
			onLogout: () => void logoutAdmin(),
			pendingCounts,
			maintenanceMode: data.settings.maintenanceMode,
			children: [syncPermissionError && /* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
				role: "alert",
				className: "mb-5 rounded-2xl p-4 sm:p-5 bg-rose-950/55 border border-rose-400/45 text-rose-100 space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime$1.jsx(CircleAlert, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
						className: "min-w-0 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime$1.jsxs("p", {
							className: "text-sm font-semibold text-white",
							children: ["Firestore Rules Needed for ", /* @__PURE__ */ import_jsx_runtime$1.jsx("span", {
								className: "font-mono text-pink-300",
								children: firebaseConfig.projectId
							})]
						}), /* @__PURE__ */ import_jsx_runtime$1.jsxs("p", {
							className: "text-xs text-rose-100/85 leading-relaxed",
							children: [
								"Signed in as ",
								/* @__PURE__ */ import_jsx_runtime$1.jsx("span", {
									className: "font-mono text-white",
									children: currentUser.email
								}),
								" (verified:",
								" ",
								/* @__PURE__ */ import_jsx_runtime$1.jsx("span", {
									className: "font-mono text-white",
									children: String(currentUser.emailVerified)
								}),
								"), but Firestore returned",
								" ",
								/* @__PURE__ */ import_jsx_runtime$1.jsx("span", {
									className: "font-mono text-rose-200",
									children: "Missing or insufficient permissions"
								}),
								". Copy the rules below, paste them in",
								" ",
								/* @__PURE__ */ import_jsx_runtime$1.jsx("strong", { children: "Firebase Console → Firestore Database → Rules" }),
								", click ",
								/* @__PURE__ */ import_jsx_runtime$1.jsx("strong", { children: "Publish" }),
								", then click ",
								/* @__PURE__ */ import_jsx_runtime$1.jsx("strong", { children: "Retry Sync" }),
								"."
							]
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
					className: "flex flex-wrap items-center gap-2 pl-8",
					children: [
						/* @__PURE__ */ import_jsx_runtime$1.jsxs("button", {
							type: "button",
							onClick: async () => {
								try {
									await navigator.clipboard.writeText("rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    // Default deny everything else\n    match /{document=**} {\n      allow read, write: if false;\n    }\n\n    function isSignedIn() {\n      return request.auth != null;\n    }\n\n    function isVerified() {\n      return isSignedIn() && request.auth.token.email_verified == true;\n    }\n\n    function isAdmin() {\n      return isVerified()\n        && request.auth.token.email is string\n        && request.auth.token.email.lower() == 'malikyaqoobnaiz7@gmail.com';\n    }\n\n    // Admin panel collections (sole Super Admin: malikyaqoobnaiz7@gmail.com)\n    match /admins/{adminId} {\n      allow get: if isAdmin() || (isSignedIn() && request.auth.uid == adminId);\n      allow list, write: if isAdmin();\n    }\n\n    // Users: admin has full access; signed-in app user can read/write only their own profile\n    match /users/{userId} {\n      allow get: if isAdmin() || (isSignedIn() && request.auth.uid == userId);\n      allow list, delete: if isAdmin();\n      allow create, update: if isAdmin() || (isSignedIn() && request.auth.uid == userId);\n    }\n\n    match /hosts/{hostId} {\n      allow read, write: if isAdmin();\n    }\n\n    match /agencies/{agencyId} {\n      allow read, write: if isAdmin();\n    }\n\n    match /coinSellers/{sellerId} {\n      allow read, write: if isAdmin();\n    }\n\n    // Gifts, coin packages & banners: app reads active items; only admin can write\n    match /gifts/{giftId} {\n      allow get, list: if isAdmin() || (resource != null && resource.data.active == true);\n      allow create, update, delete: if isAdmin();\n    }\n\n    match /coinPackages/{packageId} {\n      allow get, list: if isAdmin() || (resource != null && resource.data.active == true);\n      allow create, update, delete: if isAdmin();\n    }\n\n    match /banners/{bannerId} {\n      allow get, list: if isAdmin() || (resource != null && resource.data.active == true);\n      allow create, update, delete: if isAdmin();\n    }\n\n    match /reports/{reportId} {\n      allow read, write: if isAdmin();\n    }\n\n    match /withdrawRequests/{requestId} {\n      allow read, write: if isAdmin();\n    }\n\n    match /settings/{settingId} {\n      allow read, write: if isAdmin();\n    }\n\n    match /activity/{eventId} {\n      allow read, write: if isAdmin();\n    }\n  }\n}\n");
									setCopiedRules(true);
									pushToast("Firestore rules copied to clipboard.");
									window.setTimeout(() => setCopiedRules(false), 2e3);
								} catch {
									pushToast("Could not copy automatically. Check firestore.rules file.", "error");
								}
							},
							className: "h-9 px-3.5 nexo-btn-primary inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer",
							children: [copiedRules ? /* @__PURE__ */ import_jsx_runtime$1.jsx(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime$1.jsx(Copy, { className: "w-3.5 h-3.5" }), copiedRules ? "Rules Copied" : "Copy Firestore Rules"]
						}),
						/* @__PURE__ */ import_jsx_runtime$1.jsxs("a", {
							href: `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/rules`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-medium text-white",
							children: ["Open Firestore Rules", /* @__PURE__ */ import_jsx_runtime$1.jsx(ExternalLink, { className: "w-3.5 h-3.5" })]
						}),
						/* @__PURE__ */ import_jsx_runtime$1.jsxs("button", {
							type: "button",
							onClick: () => setSyncKey((k) => k + 1),
							className: "h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-medium text-white cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime$1.jsx(RefreshCw, { className: "w-3.5 h-3.5" }), "Retry Sync"]
						})
					]
				})]
			}), loadingData ? /* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime$1.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
					children: [
						1,
						2,
						3,
						4
					].map((i) => /* @__PURE__ */ import_jsx_runtime$1.jsx("div", { className: "nexo-card rounded-2xl h-32 animate-pulse opacity-60" }, i))
				}), /* @__PURE__ */ import_jsx_runtime$1.jsx("div", { className: "nexo-card rounded-2xl h-80 animate-pulse opacity-50" })]
			}) : /* @__PURE__ */ import_jsx_runtime$1.jsxs(import_jsx_runtime$1.Fragment, { children: [
				section === "dashboard" && /* @__PURE__ */ import_jsx_runtime$1.jsx(DashboardView, {
					users: data.users,
					hosts: data.hosts,
					giftsCount: data.gifts.length,
					totalRevenueUsd,
					totalCoinsPool,
					globalSearch,
					onNavigate: setSection,
					onOpenAddUser: () => setSection("users"),
					onAddCoins: (u) => {
						setCoinAmount(1e3);
						setCoinTarget({
							kind: "user",
							record: u
						});
					},
					onToggleUserBan: (u) => {
						const nextStatus = u.status === "active" ? "banned" : "active";
						updateDocumentRecord("users", u.id, { status: nextStatus }).then(() => {
							setData((prev) => ({
								...prev,
								users: prev.users.map((x) => x.id === u.id ? {
									...x,
									status: nextStatus
								} : x)
							}));
							pushToast(`${u.displayName} marked as ${nextStatus}.`);
						});
					}
				}),
				section === "users" && /* @__PURE__ */ import_jsx_runtime$1.jsx(UsersView, {
					users: data.users,
					globalSearch,
					onCreateUser: async (payload) => {
						const id = await createDocumentRecord("users", payload, "usr");
						setData((prev) => ({
							...prev,
							users: upsertById(prev.users, {
								id,
								...payload
							})
						}));
						pushToast(`User ${payload.displayName} created.`);
						logAdminActivity("User created", `Added ${payload.displayName} (${payload.email}).`, "users").then((act) => setData((prev) => ({
							...prev,
							activity: upsertById(prev.activity, act)
						})));
					},
					onUpdateUser: async (id, patch) => {
						await updateDocumentRecord("users", id, patch);
						setData((prev) => ({
							...prev,
							users: prev.users.map((u) => u.id === id ? {
								...u,
								...patch
							} : u)
						}));
						pushToast("User updated.");
					},
					onAddCoinsModal: (u) => {
						setCoinAmount(1e3);
						setCoinTarget({
							kind: "user",
							record: u
						});
					}
				}),
				section === "hosts" && /* @__PURE__ */ import_jsx_runtime$1.jsx(HostsView, {
					hosts: data.hosts,
					globalSearch,
					onCreateHost: async (payload) => {
						const id = await createDocumentRecord("hosts", payload, "hst");
						setData((prev) => ({
							...prev,
							hosts: upsertById(prev.hosts, {
								id,
								...payload
							})
						}));
						pushToast(`Host ${payload.name} added.`);
					},
					onUpdateHost: async (id, patch) => {
						await updateDocumentRecord("hosts", id, patch);
						setData((prev) => ({
							...prev,
							hosts: prev.hosts.map((h) => h.id === id ? {
								...h,
								...patch
							} : h)
						}));
						pushToast(`Host status updated.`);
					}
				}),
				section === "agencies" && /* @__PURE__ */ import_jsx_runtime$1.jsx(AgenciesView, {
					agencies: data.agencies,
					globalSearch,
					onCreateAgency: async (payload) => {
						const id = await createDocumentRecord("agencies", payload, "ag");
						setData((prev) => ({
							...prev,
							agencies: upsertById(prev.agencies, {
								id,
								...payload
							})
						}));
						pushToast(`Agency ${payload.name} created.`);
					},
					onUpdateAgency: async (id, patch) => {
						await updateDocumentRecord("agencies", id, patch);
						setData((prev) => ({
							...prev,
							agencies: prev.agencies.map((a) => a.id === id ? {
								...a,
								...patch
							} : a)
						}));
						pushToast("Agency updated.");
					}
				}),
				section === "coinSellers" && /* @__PURE__ */ import_jsx_runtime$1.jsx(CoinSellersView, {
					sellers: data.coinSellers,
					globalSearch,
					onCreateSeller: async (payload) => {
						const id = await createDocumentRecord("coinSellers", payload, "cs");
						setData((prev) => ({
							...prev,
							coinSellers: upsertById(prev.coinSellers, {
								id,
								...payload
							})
						}));
						pushToast(`Coin seller ${payload.name} added.`);
					},
					onUpdateSeller: async (id, patch) => {
						await updateDocumentRecord("coinSellers", id, patch);
						setData((prev) => ({
							...prev,
							coinSellers: prev.coinSellers.map((s) => s.id === id ? {
								...s,
								...patch
							} : s)
						}));
						pushToast("Seller updated.");
					},
					onAddSellerCoins: (s) => {
						setCoinAmount(5e4);
						setCoinTarget({
							kind: "seller",
							record: s
						});
					}
				}),
				section === "gifts" && /* @__PURE__ */ import_jsx_runtime$1.jsx(GiftsView, {
					gifts: data.gifts,
					globalSearch,
					onCreateGift: async (payload) => {
						try {
							const id = await createDocumentRecord("gifts", payload, "gift");
							setData((prev) => ({
								...prev,
								gifts: upsertById(prev.gifts, {
									id,
									...payload
								})
							}));
							pushToast(`Gift "${payload.name}" saved.`);
						} catch (err) {
							const msg = err instanceof Error ? err.message : "Failed to save gift.";
							let friendly = msg;
							try {
								const parsed = JSON.parse(msg);
								if (parsed?.error) friendly = parsed.error;
							} catch {}
							pushToast(`Could not save gift: ${friendly}`, "error");
							throw err;
						}
					},
					onUpdateGift: async (id, patch) => {
						try {
							await updateDocumentRecord("gifts", id, patch);
							setData((prev) => ({
								...prev,
								gifts: prev.gifts.map((g) => g.id === id ? {
									...g,
									...patch
								} : g)
							}));
							pushToast("Gift updated.");
						} catch (err) {
							const msg = err instanceof Error ? err.message : "Failed to update gift.";
							let friendly = msg;
							try {
								const parsed = JSON.parse(msg);
								if (parsed?.error) friendly = parsed.error;
							} catch {}
							pushToast(`Could not update gift: ${friendly}`, "error");
							throw err;
						}
					},
					onDeleteGift: async (id) => {
						try {
							await deleteDocumentRecord("gifts", id);
							setData((prev) => ({
								...prev,
								gifts: prev.gifts.filter((g) => g.id !== id)
							}));
							pushToast("Gift deleted.");
						} catch (err) {
							const msg = err instanceof Error ? err.message : "Failed to delete gift.";
							let friendly = msg;
							try {
								const parsed = JSON.parse(msg);
								if (parsed?.error) friendly = parsed.error;
							} catch {}
							pushToast(`Could not delete gift: ${friendly}`, "error");
							throw err;
						}
					}
				}),
				section === "coinPackages" && /* @__PURE__ */ import_jsx_runtime$1.jsx(CoinPackagesView, {
					packages: data.coinPackages,
					onCreatePackage: async (payload) => {
						const id = await createDocumentRecord("coinPackages", payload, "pkg");
						setData((prev) => ({
							...prev,
							coinPackages: upsertById(prev.coinPackages, {
								id,
								...payload
							}, false)
						}));
						pushToast(`Package "${payload.badgeLabel}" added.`);
					},
					onUpdatePackage: async (id, patch) => {
						await updateDocumentRecord("coinPackages", id, patch);
						setData((prev) => ({
							...prev,
							coinPackages: prev.coinPackages.map((p) => p.id === id ? {
								...p,
								...patch
							} : p)
						}));
						pushToast("Package updated.");
					},
					onDeletePackage: async (id) => {
						await deleteDocumentRecord("coinPackages", id);
						setData((prev) => ({
							...prev,
							coinPackages: prev.coinPackages.filter((p) => p.id !== id)
						}));
						pushToast("Package deleted.");
					}
				}),
				section === "banners" && /* @__PURE__ */ import_jsx_runtime$1.jsx(BannersView, {
					banners: data.banners,
					globalSearch,
					onCreateBanner: async (payload) => {
						const id = await createDocumentRecord("banners", payload, "bnr");
						setData((prev) => ({
							...prev,
							banners: upsertById(prev.banners, {
								id,
								...payload
							})
						}));
						pushToast(`Banner "${payload.title}" created.`);
					},
					onUpdateBanner: async (id, patch) => {
						await updateDocumentRecord("banners", id, patch);
						setData((prev) => ({
							...prev,
							banners: prev.banners.map((b) => b.id === id ? {
								...b,
								...patch
							} : b)
						}));
						pushToast("Banner updated.");
					},
					onDeleteBanner: async (id) => {
						await deleteDocumentRecord("banners", id);
						setData((prev) => ({
							...prev,
							banners: prev.banners.filter((b) => b.id !== id)
						}));
						pushToast("Banner deleted.");
					}
				}),
				section === "reports" && /* @__PURE__ */ import_jsx_runtime$1.jsx(ReportsView, {
					reports: data.reports,
					globalSearch,
					onUpdateReport: async (id, patch) => {
						await updateDocumentRecord("reports", id, patch);
						setData((prev) => ({
							...prev,
							reports: prev.reports.map((r) => r.id === id ? {
								...r,
								...patch
							} : r)
						}));
						pushToast("Report updated.");
					}
				}),
				section === "withdraw" && /* @__PURE__ */ import_jsx_runtime$1.jsx(WithdrawView, {
					requests: data.withdrawRequests,
					globalSearch,
					onUpdateRequest: async (id, patch) => {
						await updateDocumentRecord("withdrawRequests", id, patch);
						setData((prev) => ({
							...prev,
							withdrawRequests: prev.withdrawRequests.map((w) => w.id === id ? {
								...w,
								...patch
							} : w)
						}));
						pushToast(patch.kycStatus ? `KYC marked ${patch.kycStatus}.` : `Withdrawal marked ${patch.status}.`);
					}
				}),
				section === "settings" && /* @__PURE__ */ import_jsx_runtime$1.jsx(SettingsView, {
					settings: data.settings,
					onSaveSettings: async (next) => {
						await savePlatformSettings(next);
						setData((prev) => ({
							...prev,
							settings: {
								...next,
								updatedBy: currentUser.email || next.updatedBy
							}
						}));
						pushToast("Platform settings saved to Firestore.");
					},
					onResetAllData: handleResetAllData,
					resettingAll
				})
			] })]
		}),
		/* @__PURE__ */ import_jsx_runtime$1.jsx(Modal, {
			open: Boolean(coinTarget),
			title: coinTarget?.kind === "user" ? `Add Coins to ${coinTarget.record.displayName}` : coinTarget?.kind === "seller" ? `Add Coins to ${coinTarget.record.name}` : "Add Coins",
			onClose: () => setCoinTarget(null),
			children: /* @__PURE__ */ import_jsx_runtime$1.jsxs("form", {
				onSubmit: handleConfirmAddCoins,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
						className: "flex items-center gap-2 text-xs text-purple-200/75",
						children: [/* @__PURE__ */ import_jsx_runtime$1.jsx(Coins, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ import_jsx_runtime$1.jsxs("span", { children: [
							"Current Balance:",
							" ",
							/* @__PURE__ */ import_jsx_runtime$1.jsx("strong", {
								className: "font-mono text-amber-300",
								children: (coinTarget?.kind === "user" ? coinTarget.record.coins : coinTarget?.record.coinsBalance || 0).toLocaleString()
							}),
							" ",
							"coins"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime$1.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime$1.jsx("label", {
							className: "block text-xs font-medium text-purple-200/80 mb-1.5",
							children: "Amount to Add"
						}),
						/* @__PURE__ */ import_jsx_runtime$1.jsx("input", {
							type: "number",
							min: 1,
							required: true,
							value: coinAmount,
							onChange: (e) => setCoinAmount(Number(e.target.value)),
							className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 text-base text-amber-300 font-mono focus:border-pink-400 focus:outline-none"
						}),
						/* @__PURE__ */ import_jsx_runtime$1.jsx("div", {
							className: "mt-2.5 flex flex-wrap gap-2",
							children: [
								500,
								1e3,
								5e3,
								1e4,
								5e4
							].map((preset) => /* @__PURE__ */ import_jsx_runtime$1.jsxs("button", {
								type: "button",
								onClick: () => setCoinAmount(preset),
								className: "px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-[11px] font-mono text-purple-100 cursor-pointer",
								children: ["+", preset.toLocaleString()]
							}, preset))
						})
					] }),
					/* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
						className: "flex justify-end gap-2 pt-2",
						children: [/* @__PURE__ */ import_jsx_runtime$1.jsx("button", {
							type: "button",
							onClick: () => setCoinTarget(null),
							className: "px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer",
							children: "Cancel"
						}), /* @__PURE__ */ import_jsx_runtime$1.jsx("button", {
							type: "submit",
							disabled: savingCoins,
							className: "nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50",
							children: savingCoins ? "Updating…" : "Confirm Add Coins"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime$1.jsx("div", {
			className: "fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none",
			children: toasts.map((t) => /* @__PURE__ */ import_jsx_runtime$1.jsxs("div", {
				className: `pointer-events-auto rounded-xl px-4 py-3 text-xs font-medium flex items-center gap-2.5 shadow-xl border backdrop-blur-md ${t.tone === "error" ? "bg-rose-950/90 border-rose-400/45 text-rose-100" : "bg-[#1f0d3f]/95 border-pink-400/40 text-white"}`,
				children: [t.tone === "error" ? /* @__PURE__ */ import_jsx_runtime$1.jsx(CircleAlert, { className: "w-4 h-4 text-rose-400 shrink-0" }) : /* @__PURE__ */ import_jsx_runtime$1.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime$1.jsx("span", { children: t.text })]
			}, t.id))
		})
	] });
}
function App() {
	return /* @__PURE__ */ import_jsx_runtime$1.jsx(ErrorBoundary, { children: /* @__PURE__ */ import_jsx_runtime$1.jsx(NexoAdminApp, {}) });
}
var import_react, import_jsx_runtime$1, EMPTY_DATASET;
function init_App() {
	return (init_App = __esmMin((() => {
		import_react = /* @__PURE__ */ __toESM(require_react(), 1);
		init_index_esm$3();
		init_coins(), init_circle_check(), init_circle_alert(), init_copy(), init_external_link(), init_refresh_cw();
		init_firebase();
		init_firestoreRulesText();
		init_dataService();
		init_ErrorBoundary();
		init_LoginView();
		init_AdminShell();
		init_SharedUI();
		init_DashboardView();
		init_UsersView();
		init_HostsView();
		init_AgenciesView();
		init_CoinSellersView();
		init_GiftsView();
		init_CoinPackagesView();
		init_BannersView();
		init_ReportsView();
		init_WithdrawView();
		init_SettingsView();
		import_jsx_runtime$1 = require_jsx_runtime();
		EMPTY_DATASET = {
			users: [],
			hosts: [],
			agencies: [],
			coinSellers: [],
			gifts: [],
			coinPackages: [],
			banners: [],
			reports: [],
			withdrawRequests: [],
			admins: [],
			activity: [],
			settings: DEFAULT_SETTINGS
		};
	})))();
}
// src/main.tsx
var import_client, import_jsx_runtime;
function init_main() {
	return (init_main = __esmMin((() => {
		import_client = require_client();
		init_App();
		import_jsx_runtime = require_jsx_runtime();
		import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
	})))();
}
// index.html
function init_applet() {
	return (init_applet = __esmMin((() => {
		init_modulepreload_polyfill();
		init_main();
	})))();
}
init_applet();
