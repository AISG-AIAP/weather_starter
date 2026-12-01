import type { ReactNode } from 'react';

interface TileShellProps {
  icon: ReactNode;
  title: string;
  className?: string;
  children: ReactNode;
}

export function TileShell({ icon, title, className = '', children }: TileShellProps) {
  return (
    <section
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
