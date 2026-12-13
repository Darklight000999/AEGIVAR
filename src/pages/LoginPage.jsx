import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import LoadingState from '../components/LoadingState.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { loginWithEmail, loginWithGoogle, readableAuthError } from '../services/auth.js';

export default function LoginPage() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const destination = location.state?.from || '/';

  if (loading) return <LoadingState />;
  if (user && profile) return <Navigate to="/" replace />;

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      await loginWithEmail({ email: form.get('email'), password: form.get('password') });
      navigate(destination, { replace: true });
    } catch (authError) {
      setError(readableAuthError(authError));
    } finally {
      setBusy(false);
    }
  }

  async function googleLogin() {
    setError('');
    setBusy(true);
    try {
      await loginWithGoogle();
      navigate('/', { replace: true });
    } catch (authError) {
      setError(readableAuthError(authError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout eyebrow="Welcome back" title="Sign in to your account" description="Manage your rental workspace securely.">
      <button className="button-google" onClick={googleLogin} disabled={busy} type="button"><span className="google-g">G</span>Continue with Google</button>
      <div className="divider"><span>or sign in with email</span></div>
      <form className="space-y-5" onSubmit={submit}>
        <label className="field-label" htmlFor="email">Email address<input id="email" className="field-input mt-2" type="email" name="email" autoComplete="email" maxLength="254" required /></label>
        <PasswordField id="password" name="password" required minLength="6" />
        <div className="-mt-1 text-right"><Link className="text-link" to="/forgot-password">Forgot password?</Link></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button-primary w-full" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <p className="mt-7 text-center text-sm text-muted">New to AEGIVAR? <Link className="text-link" to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}
