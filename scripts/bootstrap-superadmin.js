#!/usr/bin/env node
// Run only on a trusted machine with Firebase Admin credentials from Application Default Credentials.
const admin = require('firebase-admin');
const projectId = process.env.FIREBASE_PROJECT_ID;
const uid = process.env.TARGET_UID;
if (!projectId || !uid) { console.error('Set FIREBASE_PROJECT_ID and TARGET_UID.'); process.exit(1); }
admin.initializeApp({ projectId, credential: admin.credential.applicationDefault() });
(async () => {
  const user = await admin.auth().getUser(uid);
  if (!user.emailVerified) throw new Error('Target email is not verified. Refusing to grant super_admin.');
  await admin.auth().setCustomUserClaims(uid, { ...(user.customClaims || {}), role:'super_admin' });
  await admin.firestore().collection('profiles').doc(uid).set({ email:user.email || null, displayName:user.displayName || null, role:'super_admin', organizationId:null, status:'active', updatedAt:admin.firestore.FieldValue.serverTimestamp() }, { merge:true });
  console.log(`Granted super_admin to verified UID ${uid}. Sign out/in to refresh claims.`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
