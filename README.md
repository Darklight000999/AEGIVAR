# AEGIVAR — Enterprise cybersecurity portal foundation

This repository now contains an original, configurable project foundation based on the requirements and source text supplied in the conversation. The original ZIP was not available, so no claim is made that ZIP assets or backend code were inspected or reused. The included emblem is a new SVG placeholder, not the supplied brand artwork.

## Included capabilities

- Responsive public site with accessible theme toggle and audit-intake form.
- Firebase email/password sign-in, account registration, email verification, and password recovery.
- Authenticated management portal with role display and server-mediated lists/record creation.
- Firebase Cloud Functions callable API for audit/access intake, tenant-scoped records, organization creation, and member provisioning.
- Firestore rules deny direct client writes and protect user profiles; Storage is private by default.
- Roles: `super_admin`, `admin`, `manager`, `staff`, `client`. New sign-ups are not granted an organization or role claim automatically.

This is a security-conscious starter, **not a production-ready or independently security-audited platform**. Billing/payment processing, report PDF generation, full team/project workflows, backups, monitoring and comprehensive automated tests still require implementation and verification. The UI only exposes a subset of the backend's authorization model.

## 1. Prerequisites

Install Node.js 20+, Firebase CLI, and Git. Create/use a Firebase project you control. The prior README referenced project ID `login-verification-nov-2026`; that value is carried as a project identifier only. No Firebase Web API key or private credentials were supplied. Replace the blank `apiKey` in `js/firebase.js` with the project's browser configuration from Firebase Console. Firebase browser config is not an Admin credential, but restrict its API key and authorized domains.

```sh
npm install -g firebase-tools
firebase login
firebase use --add
```

Choose the correct project when asked. Do not commit `.env`, service-account JSON, private keys or payment secrets.

## 2. Install and deploy backend

```sh
cd functions
npm install
cd ..
firebase deploy --only functions,firestore:rules,firestore:indexes,storage
```

Enable **Authentication → Sign-in method → Email/Password** in Firebase Console. Set authorized domains. Set up email templates and appropriate password policy. Configure Firebase App Check before public launch; then enforce App Check for callable functions and review abuse controls. Firebase Functions require a billing-enabled plan in many regions/use cases; check current Firebase pricing and quotas.

The `firebase.json` Functions runtime targets Node 20. The backend uses the Functions v2 callable API and Admin SDK; server authorization uses verified Firebase ID-token custom claims. Callable functions use the default Functions region (`us-central1`).

## 3. Bootstrap the first Super Admin

Create a user using the registration screen, verify the email, then run this script from a trusted local machine with Google Application Default Credentials authorized for the Firebase project. Grant only the required IAM roles and never place credentials in this repository.

```sh
cd scripts
npm install
GOOGLE_APPLICATION_CREDENTIALS="/secure/path/service-account.json" FIREBASE_PROJECT_ID="your-project-id" TARGET_UID="verified-firebase-auth-uid" npm run bootstrap
```

The script sets the `super_admin` custom claim and profile. Store the credential outside the checkout and delete/revoke it according to your credential policy. Sign out and sign in again to refresh the ID token. Subsequently, a super admin can create organizations and administrators can provision members using the callable backend. A role dropdown or browser-side change is never authoritative.

## 4. Set up Firebase Storage

Storage is denied by default. Before enabling uploads, define an authenticated upload workflow, trusted organization membership claims, content type/size limits, malware scanning and retention. Do not loosen `storage.rules` to public access. The current UI does not upload files.

## 5. Public intake and data operations

The public website can submit an audit request through `requestAudit`; the portal can submit `requestAccess`. Submissions are stored in Firestore with a server timestamp. The generic record API supports organization-scoped `projects`, `findings`, `tickets`, and `invoices`; managers/admins can read the relevant collections while clients have narrower access. Public intake is data collection, so publish a privacy notice, configure retention, restrict staff access and verify regional legal requirements before use.

No card payments are collected or processed. Invoice records are not a payment gateway. Add a vetted payment provider through server-side functions only if needed; never store payment secrets in browser code.

## 6. Hosting

GitHub Pages is suitable for the static public frontend, but does not execute Functions. Deploy backend separately with Firebase. For a single hosting deployment, Firebase Hosting can serve the repository root:

```sh
firebase deploy --only hosting
```

Configure the GitHub Pages or Firebase Hosting domain in Authentication authorized domains. Static page visibility is not an access control; confidential data is served only by authorized backend calls.

## 7. Data model and security

Organization data uses `organizationId` as a server-assigned field. The `organizationId` and `role` custom claims are set by trusted Admin SDK code only. Admin SDK bypasses Firestore Rules, so each callable validates authentication, verified email, claims, role, collection, operation, and organization scope before access. Rules deny direct writes to application data. Review `functions/index.js` and run the Emulator Suite plus independent authorization tests before launch. The provided generic callable layer is intentionally restrictive but still needs a formal threat model and review.

Backups are not configured by these files. Configure scheduled Firestore exports to a protected Cloud Storage bucket, retention/restore drills, monitoring and incident procedures before production.

## Checks and limitations

- Syntax/deployment checks were not run in this environment; dependencies, Firebase project credentials and Emulator Suite are not available here.
- No rules or authorization tests have been executed. Do not treat the platform as production-ready.
- Add Firebase Emulator Suite tests (Auth/Firestore/Functions/Storage), role-by-role cross-organization denial tests, accessibility checks, mobile browser checks and restore tests.
- Replace all example branding/contact details with verified organization information.
