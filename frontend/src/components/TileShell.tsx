import type { ReactNode } from 'react';

interface TileShellProps {
  icon: ReactNode;
  title: string;
  className?: string;
  /** Observation time; themes may show it as a corner chip (unstyled by default). */
  stamp?: string | null;
  children: ReactNode;
}

export function TileShell({ icon, title, className = '', stamp, children }: TileShellProps) {
  return (
    <section
      data-stamp={stamp ?? undefined}
      className={`theme-card flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-xl ${className}`}
    >
      <header className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
        {icon}
        <span>{title}</span>
      </header>
      <div className="flex-1">{children}</div>
    </section>
  );
}
