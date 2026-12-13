import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase.js';
import { ensureUserProfile } from '../services/auth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileError, setProfileError] = useState('');

  useEffect(() => onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);
    setProfile(null);
    setProfileError('');

    if (!currentUser) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const profileRef = doc(db, 'users', currentUser.uid);
      const snapshot = await getDoc(profileRef);
      const currentProfile = snapshot.exists()
        ? snapshot.data()
        : await ensureUserProfile(currentUser);
      setProfile(currentProfile);
    } catch (error) {
      console.error('Unable to load the signed-in user profile.', error);
      setProfileError('Your account is signed in, but its profile could not be loaded. Check your connection and Firestore rules, then try again.');
    } finally {
      setLoading(false);
    }
  }), []);

  const value = useMemo(() => ({ user, profile, loading, profileError }), [user, profile, loading, profileError]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
