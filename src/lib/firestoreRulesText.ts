export const RECOMMENDED_FIRESTORE_RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Default deny everything else
    match /{document=**} {
      allow read, write: if false;
    }

    function isSignedIn() {
      return request.auth != null;
    }

    function isVerified() {
      return isSignedIn() && request.auth.token.email_verified == true;
    }

    function isAdmin() {
      return isVerified()
        && request.auth.token.email is string
        && request.auth.token.email.lower() == 'malikyaqoobnaiz7@gmail.com';
    }

    // Admin panel collections (sole Super Admin: malikyaqoobnaiz7@gmail.com)
    match /admins/{adminId} {
      allow get: if isAdmin() || (isSignedIn() && request.auth.uid == adminId);
      allow list, write: if isAdmin();
    }

    // Users: admin has full access; signed-in app user can read/write only their own profile
    match /users/{userId} {
      allow get: if isAdmin() || (isSignedIn() && request.auth.uid == userId);
      allow list, delete: if isAdmin();
      allow create, update: if isAdmin() || (isSignedIn() && request.auth.uid == userId);
    }

    match /hosts/{hostId} {
      allow read, write: if isAdmin();
    }

    match /agencies/{agencyId} {
      allow read, write: if isAdmin();
    }

    match /coinSellers/{sellerId} {
      allow read, write: if isAdmin();
    }

    // Gifts, coin packages & banners: app reads active items; only admin can write
    match /gifts/{giftId} {
      allow get, list: if isAdmin() || (resource != null && resource.data.active == true);
      allow create, update, delete: if isAdmin();
    }

    match /coinPackages/{packageId} {
      allow get, list: if isAdmin() || (resource != null && resource.data.active == true);
      allow create, update, delete: if isAdmin();
    }

    match /banners/{bannerId} {
      allow get, list: if isAdmin() || (resource != null && resource.data.active == true);
      allow create, update, delete: if isAdmin();
    }

    match /reports/{reportId} {
      allow read, write: if isAdmin();
    }

    match /withdrawRequests/{requestId} {
      allow read, write: if isAdmin();
    }

    match /settings/{settingId} {
      allow read, write: if isAdmin();
    }

    match /activity/{eventId} {
      allow read, write: if isAdmin();
    }
  }
}
`;
