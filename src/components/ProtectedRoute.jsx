import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import LoadingState from './LoadingState.jsx';

export default function ProtectedRoute({ children, roles }) {
  const { user, profile, loading, profileError } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingState />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (profileError || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-canvas px-5">
        <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-soft">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[.18em] text-forest">Profile unavailable</p>
          <h1 className="mb-3 text-2xl font-semibold">We couldn’t open your workspace</h1>
          <p className="text-sm leading-6 text-muted">{profileError || 'Your user profile is not available yet.'}</p>
          <button className="button-primary mt-6" onClick={() => window.location.reload()}>Try again</button>
        </div>
      </main>
    );
  }
  if (roles && !roles.includes(profile.role)) return <Navigate to="/" replace />;
  return children;
}
