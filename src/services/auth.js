import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from './firebase.js';

const googleProvider = new GoogleAuthProvider();

// New public accounts always receive the least-privileged role. An owner must assign elevated roles separately.
export async function ensureUserProfile(user) {
  const profileRef = doc(db, 'users', user.uid);
  const profileSnapshot = await getDoc(profileRef);

  if (profileSnapshot.exists()) {
    const existing = profileSnapshot.data();
    // The auth observer can create the profile before signup finishes updating the display name.
    if (!existing.displayName && user.displayName) {
      await updateDoc(profileRef, { displayName: user.displayName });
      return { ...existing, displayName: user.displayName };
    }
    return existing;
  }

  const profile = {
    ownerId: user.uid,
    createdAt: serverTimestamp(),
    email: user.email ?? '',
    displayName: user.displayName ?? '',
    photoURL: user.photoURL ?? '',
    role: 'tenant',
    language: 'en',
    darkMode: false,
    currency: 'INR',
  };
  await setDoc(profileRef, profile);
  return { ...profile, createdAt: new Date() };
}

export async function registerWithEmail({ name, email, password }) {
  const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(result.user, { displayName: name.trim() });
  await ensureUserProfile(result.user);
  return result.user;
}

export async function loginWithEmail({ email, password }) {
  const result = await signInWithEmailAndPassword(auth, email.trim(), password);
  await ensureUserProfile(result.user);
  return result.user;
}

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  await ensureUserProfile(result.user);
  return result.user;
}

export function sendResetEmail(email) {
  return sendPasswordResetEmail(auth, email.trim());
}

export function logout() {
  return signOut(auth);
}

export function readableAuthError(error) {
  const messages = {
    'auth/email-already-in-use': 'An account already exists for this email. Try signing in instead.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/user-not-found': 'No account was found for this email.',
    'auth/wrong-password': 'Email or password is incorrect.',
    'auth/weak-password': 'Choose a password with at least 8 characters.',
    'auth/popup-closed-by-user': 'The Google sign-in window was closed before finishing.',
    'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
    'auth/too-many-requests': 'Too many attempts. Wait a little and try again.',
    'auth/network-request-failed': 'Network error. Check your connection and try again.',
  };
  return messages[error?.code] ?? 'Something went wrong. Please try again.';
}
