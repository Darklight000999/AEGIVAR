// Browser Firebase configuration is public client configuration, not an Admin credential.
// Fill apiKey and appId from Firebase Console > Project settings > Your apps.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getFunctions } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js';
export const firebaseConfig = { apiKey: '', authDomain: 'login-verification-nov-2026.firebaseapp.com', projectId: 'login-verification-nov-2026', storageBucket: 'login-verification-nov-2026.appspot.com', messagingSenderId: '', appId: '' };
export const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
export const app = configured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const functions = app ? getFunctions(app, 'us-central1') : null;
