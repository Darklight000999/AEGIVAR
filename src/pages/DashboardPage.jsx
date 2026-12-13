import { useState } from 'react';
import { logout, readableAuthError } from '../services/auth.js';
import { useAuth } from '../context/AuthContext.jsx';

const phaseCards = [
  { number: '02', title: 'Properties & tenants', detail: 'Property, unit and tenant records', status: 'Next phase' },
  { number: '03', title: 'Leases & payments', detail: 'Agreements, rent entries and receipts', status: 'Planned' },
  { number: '04', title: 'Reports & reminders', detail: 'Income, dues and lease notifications', status: 'Planned' },
];

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [logoutError, setLogoutError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleLogout() {
    setBusy(true);
    setLogoutError('');
    try {
      await logout();
    } catch (error) {
      setLogoutError(readableAuthError(error));
    } finally {
      setBusy(false);
    }
  }

  const name = profile?.displayName || user?.displayName || user?.email?.split('@')[0] || 'there';
  const role = profile?.role || 'tenant';

  return (
    <main className="min-h-screen bg-canvas">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a className="brand" href="#/" aria-label="AEGIVAR Rentals dashboard"><span className="brand-mark" aria-hidden="true">A</span><span>AEGIVAR <span className="font-normal text-muted">Rentals</span></span></a>
          <div className="flex items-center gap-3">
            <span className="hidden text-right sm:block"><span className="block text-sm font-semibold text-ink">{name}</span><span className="block text-xs capitalize text-muted">{role}</span></span>
            <button type="button" onClick={handleLogout} disabled={busy} className="button-outline">{busy ? 'Signing out…' : 'Sign out'}</button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <section className="welcome-panel">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-lime">YOUR RENTAL WORKSPACE</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Good to see you, {name}.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">Your account is ready. This phase delivers the secure sign-in foundation; rental records will be added in the following phases.</p>
          </div>
          <div className="welcome-symbol" aria-hidden="true">⌂</div>
        </section>
        {logoutError && <p className="form-error mb-6" role="alert">{logoutError}</p>}
        <section className="mt-9" aria-labelledby="phase-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div><p className="section-kicker">PRODUCT ROADMAP</p><h2 id="phase-heading" className="mt-1 text-xl font-semibold">Your workspace is taking shape</h2></div>
            <span className="rounded-full bg-lime px-3 py-1.5 text-xs font-semibold text-forest">Phase 1 · Authentication</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {phaseCards.map((card) => <article className="phase-card" key={card.number}>
              <div className="mb-7 flex items-center justify-between"><span className="phase-number">{card.number}</span><span className="text-xs font-medium text-muted">{card.status}</span></div>
              <h3 className="text-base font-semibold">{card.title}</h3><p className="mt-1 text-sm text-muted">{card.detail}</p>
            </article>)}
          </div>
        </section>
        <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"><div><p className="section-kicker">ACCOUNT</p><h2 className="mt-1 font-semibold">You’re signed in securely</h2></div><span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#eef5ec] px-3 py-1.5 text-xs font-semibold text-forest"><span className="h-1.5 w-1.5 rounded-full bg-[#44815d]" />Firebase session active</span></div>
          <p className="mt-4 break-all text-sm text-muted">{user?.email}</p>
          <p className="mt-3 text-xs leading-5 text-muted">Role-based access is enforced by Firestore security rules. Account registration cannot grant itself admin or manager permissions.</p>
        </section>
        <footer className="mt-10 border-t border-line pt-5 text-xs text-muted">AEGIVAR Rentals · Phase 1 foundation</footer>
      </div>
    </main>
  );
}
