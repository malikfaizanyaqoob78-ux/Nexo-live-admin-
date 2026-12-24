# NEXO Live Admin Panel — Security Specification

## 1. Data Invariants
1. **Strict Admin-Only Gate**: Every read, list, create, update, and delete on all 12 collections (`/admins`, `/users`, `/hosts`, `/agencies`, `/coinSellers`, `/gifts`, `/coinPackages`, `/banners`, `/reports`, `/withdrawRequests`, `/settings`, `/activity`) requires `isAdmin()`.
2. **Verified Admin Identity**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` AND matching the sole authorized Super Admin email (`malikfaizanyaqoob78@gmail.com`).
3. **No Privilege Escalation / Self-Registration**: Unauthenticated or non-admin users cannot read `/admins` or create their own `/admins/{uid}` document.
4. **PII Isolation**: `/users` (emails, device IDs) and `/withdrawRequests` (emails, DOB, masked ID numbers) are completely inaccessible to non-admin accounts.
5. **Strict Schema Keys & Sizes**: Every write validates required & allowed keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update), strict types, numeric bounds, enums, and `.size()` caps on every string and array.
6. **Path ID Hardening**: Single-document `get`, `create`, `update`, and `delete` enforce `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, length <= 128).
7. **Temporal Integrity**: `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on create and update.
8. **Settings Singleton**: `/settings/{settingId}` restricts writes to valid document IDs (`platform`).

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. Unauthenticated `list` on `/users`
2. Authenticated non-admin Google user `get` on `/withdrawRequests/wd-1`
3. Email spoof: `email == "malikfaizanyaqoob78@gmail.com"` with `email_verified == false` attempting `list` on `/users`
4. Non-admin attempting `create` on `/admins/{ownUid}` with `{ role: "super_admin", active: true }`
5. Admin attempting `create` on `/gifts/bad gift id!!` (invalid path ID regex)
6. Admin attempting `create` on `/users/u-1` with extra ghost field `{ isSuperAdmin: true }`
7. Admin attempting `update` on `/users/u-1` mutating immutable `createdAt`
8. Admin attempting `create` on `/gifts/g-1` with `coinPrice: -500` (negative price)
9. Admin attempting `create` on `/coinPackages/p-1` with `features` array length > 6
10. Admin attempting `create` on `/settings/platform` with `appName` length > 30
11. Admin attempting `create` on `/banners/b-1` with forged past timestamp `createdAt` != `request.time`
12. Authenticated non-admin attempting `delete` on `/reports/r-1`

## 3. Red Team Audit Summary
- **Shadow Update Test**: Every `create` checks `hasAll` + `hasOnly`; every `update` checks `affectedKeys().hasOnly(...)` AND calls `isValid[Entity](incoming())`.
- **Email Spoofing Test**: `request.auth.token.email_verified == true` is checked before matching the bootstrapped email AND inside `isAdmin()`.
- **PII Blanket Test**: Zero blanket `isSignedIn()` reads exist anywhere; all PII collections require `isAdmin()`.
- **Query Trust Test**: Every `allow list` enforces `isAdmin()` directly in rules (zero client delegation).
- **Denial of Wallet Guard**: Evaluation order is strictly `isSignedIn()` -> `isValidId()` / `isValid[Entity]()` -> DB lookups (`get`/`exists`).
- **Conflict Report**: Passed — no Identity Spoofing, State Shortcutting, Resource Poisoning, or Value Poisoning paths remain. (Users are encouraged to review and harden rules further before wide production rollout.)
