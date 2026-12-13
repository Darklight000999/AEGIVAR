import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import LoadingState from '../components/LoadingState.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { readableAuthError, registerWithEmail } from '../services/auth.js';

export default function SignupPage() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (loading) return <LoadingState />;
  if (user && profile) return <Navigate to="/" replace />;

  async function submit(event) {
    event.preventDefault();
    setError('');
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const password = String(form.get('password') ?? '');
    if (name.length < 2) {
      setError('Enter your name (at least 2 characters).');
      return;
    }
    if (password.length < 8) {
      setError('Use a password with at least 8 characters.');
      return;
    }

    setBusy(true);
    try {
      await registerWithEmail({ name, email: form.get('email'), password });
      navigate('/', { replace: true });
    } catch (authError) {
      setError(readableAuthError(authError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout eyebrow="Get started" title="Create your account" description="Start with a secure account. Your owner can assign a different role after signup." footer={<>Already registered? <Link className="text-link" to="/login">Sign in</Link></>}>
      <form className="space-y-5" onSubmit={submit}>
        <label className="field-label" htmlFor="name">Full name<input id="name" className="field-input mt-2" name="name" autoComplete="name" maxLength="120" required /></label>
        <label className="field-label" htmlFor="email">Email address<input id="email" className="field-input mt-2" type="email" name="email" autoComplete="email" maxLength="254" required /></label>
        <PasswordField id="password" label="Password" name="password" autoComplete="new-password" required minLength="8" />
        <p className="text-xs leading-5 text-muted">New accounts are assigned the tenant role by default. Admin or manager access can only be granted by the property owner.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button-primary w-full" type="submit" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
    </AuthLayout>
  );
}
