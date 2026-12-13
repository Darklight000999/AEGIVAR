import { Link } from 'react-router-dom';

export default function AuthLayout({ eyebrow, title, description, children, footer }) {
  return (
    <main className="grid min-h-screen bg-canvas lg:grid-cols-[1fr_.92fr]">
      <section className="flex flex-col px-6 py-7 sm:px-10 lg:px-14">
        <Link className="brand w-fit" to="/login" aria-label="AEGIVAR Rentals home">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>AEGIVAR <span className="font-normal text-muted">Rentals</span></span>
        </Link>
        <div className="mx-auto my-auto w-full max-w-[430px] py-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-forest">{eyebrow}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h1>
          <p className="mb-8 mt-3 text-sm leading-6 text-muted">{description}</p>
          {children}
          {footer && <div className="mt-7 text-center text-sm text-muted">{footer}</div>}
        </div>
        <p className="text-xs text-muted">Secure access for property owners, managers and tenants.</p>
      </section>
      <aside className="auth-art hidden flex-col justify-between p-12 text-white lg:flex">
        <div className="self-end rounded-full border border-white/20 px-4 py-2 text-xs tracking-wide text-white/80">RENTAL OPERATIONS, MADE CLEAR</div>
        <div className="max-w-xl pb-16">
          <div className="mb-8 grid h-16 w-16 place-items-center rounded-2xl bg-lime text-2xl font-bold text-forest">⌂</div>
          <h2 className="text-4xl font-semibold leading-tight">A calmer way to manage the places people call home.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-white/70">Keep your rental workflow organized. Your account role determines which records you can access.</p>
        </div>
        <p className="text-xs text-white/50">AEGIVAR Rentals · Phase 1 foundation</p>
      </aside>
    </main>
  );
}
