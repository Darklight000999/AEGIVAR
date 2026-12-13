# AEGIVAR Rentals

A mobile-first rentals management app built with React, Vite, Tailwind CSS, Firebase Authentication and Cloud Firestore. This branch delivers **Phase 1: project foundation and authentication**. Properties, tenants, leases, payments, reports and notifications are planned for later phases and are not implemented yet.

## Phase 1 includes

- Vite + React + Tailwind CSS project configuration, with HashRouter for GitHub Pages.
- Email/password and Google sign-in, signup, password reset and logout.
- Auth-session initialization/loading state and a protected dashboard route.
- Tenant-default profile creation. Registration never grants admin or manager privileges.
- Firestore rules for the `users`, `properties`, `units`, `tenants`, `leases`, `payments`, `expenses` and `maintenanceRequests` collections, scoped to the owner/manager or the tenant UID as appropriate.
- GitHub Actions build and GitHub Pages deployment workflow.

## 1. Create and configure Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/). The Spark plan works for this client-side phase; review current Firebase quotas before production use.
2. In **Project settings → General**, register a Web app and copy its Firebase web configuration.
3. In **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
4. In **Authentication → Settings → Authorized domains**, add `darklight000999.github.io`. Firebase may already authorize it after your first deployment; verify it is listed. Add `localhost` for local development if needed.
5. Create a **Cloud Firestore** database in production mode. Deploy `firestore.rules` and `firestore.indexes.json` from this repository using the Firebase CLI:

   ```sh
   npm install -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules,firestore:indexes
   ```

   Select the same Firebase project registered for the web app. Never publish permissive rules to make a client-side error disappear.

## 2. Configure local development

```sh
cp .env.example .env.local
npm install
npm run dev
```

Fill `.env.local` with the web app values using the `VITE_FIREBASE_*` variable names. `.env.local` is ignored by Git. Values in a Firebase web configuration are visible to browser users; Firestore rules are the security boundary. Do not put service-account keys, private keys or other server credentials in Vite variables.

## 3. Set up GitHub Actions secrets

In **GitHub → Settings → Secrets and variables → Actions**, create these repository secrets from the Firebase web app configuration:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

The workflow requires all six values and fails with the missing secret name instead of deploying a broken build. These public Firebase web-app values are passed only into the build; never add Firebase Admin credentials to GitHub Pages.

## 4. Enable GitHub Pages

1. Open **Repository → Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Merge this phase-1 branch into `main`. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the Vite `dist/` artifact.
4. The project is built with base path `/AEGIVAR/`; the app uses `HashRouter`, so routes work on GitHub Pages without server rewrites.
5. Add or confirm the Pages hostname `darklight000999.github.io` in Firebase Authentication's authorized domains.

## 5. Create the first owner/admin

For safety, public signup creates only a `tenant` profile. To bootstrap the owner after signing up, find the Firebase Authentication user's UID, then in **Firestore → Data** create/update `users/{uid}` with:

```json
{
  "ownerId": "THE_SAME_UID",
  "createdAt": "a Firestore timestamp",
  "email": "owner@example.com",
  "displayName": "Property Owner",
  "role": "admin",
  "language": "en",
  "darkMode": false,
  "currency": "INR"
}
```

Use a Firestore **timestamp** value for `createdAt`, not the quoted example text. Managers must be assigned by the owner and have `role: "manager"` plus `ownerId` set to the owning admin's UID. Never allow users to select their own role during sign-up. The app's current phase does not yet include team-member administration.

## Firestore ownership model

Every application record includes `ownerId` and `createdAt`. Admin accounts own records where `ownerId` is their UID. A manager can access only records whose `ownerId` matches the manager profile's assigned owner. Tenant-visible leases, rent payments/receipts and maintenance requests must include `tenantUid` equal to the Firebase Auth UID; tenants cannot write to those records except to create a maintenance request for their assigned owner. The rules deny all unlisted collections and all unauthenticated access.

A tenant profile created before an owner assigns it initially has its own UID as `ownerId`. To associate that tenant with a rental owner, the owner will need to set the tenant's profile `ownerId` to the owner's UID using a trusted workflow; that assignment UI is part of a later phase. Test all authorization paths with the Firebase Emulator Suite before production use. Client-side route guards improve navigation but do not replace Firestore security rules.

## Current scope

This is the completed phase-1 authentication foundation, not the complete rentals product. There is no property, tenant, lease, rent/payment, expense, maintenance, report, notification, language-switching, or dark-mode workflow yet. Those modules belong to later phases. The deployment workflow and repository settings still require the Firebase secrets and Pages configuration above; credentials and account settings cannot be provisioned by this source code.
