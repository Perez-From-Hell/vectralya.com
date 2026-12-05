import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type LegalPageProps = {
  title: string;
  updated: string;
  children: ReactNode;
};

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand font-sans text-ink">
      <div className="glow pointer-events-none absolute inset-0" />
      <header className="relative z-10 mx-auto max-w-3xl px-6 pt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-sm text-muted transition hover:text-ink"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-indigo-500 font-display font-bold text-white">
            V
          </span>
          <span className="font-display font-semibold tracking-tight text-ink">VECTRALYA</span>
        </Link>
      </header>
      <main className="relative z-10 mx-auto max-w-3xl px-6 py-12 pb-24">
        <h1 className="font-display text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted">Última actualización: {updated}</p>
        <div className="mt-10 space-y-6 text-sm leading-relaxed text-ink/85">{children}</div>
        <p className="mt-12 text-sm text-muted">
          <Link to="/" className="text-accent transition hover:underline">
            Volver al inicio
          </Link>
        </p>
      </main>
    </div>
  );
}
