import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { readableAuthError, sendResetEmail } from '../services/auth.js';

export default function ForgotPasswordPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const email = new FormData(event.currentTarget).get('email');
    try {
      await sendResetEmail(email);
      setSent(true);
    } catch (authError) {
      setError(readableAuthError(authError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout eyebrow="Account recovery" title="Reset your password" description="We’ll send a password reset link to the email address on your account." footer={<Link className="text-link" to="/login">Back to sign in</Link>}>
      {sent ? (
        <div className="success-box" role="status"><strong>Check your inbox</strong><span>If an account matches that email, Firebase will send password reset instructions.</span></div>
      ) : (
        <form className="space-y-5" onSubmit={submit}>
          <label className="field-label" htmlFor="email">Email address<input id="email" className="field-input mt-2" type="email" name="email" autoComplete="email" maxLength="254" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button-primary w-full" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send reset link'}</button>
        </form>
      )}
    </AuthLayout>
  );
}
