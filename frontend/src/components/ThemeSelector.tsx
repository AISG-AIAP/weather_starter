import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { CheckIcon, PaletteIcon } from './icons';
import type { Theme } from '../theme/themes';

function Swatch({ theme }: { theme: Theme }) {
  const [from, to, accent] = theme.swatch;
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-4 w-4 shrink-0 rounded-full border border-white/25"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <span
        className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full"
        style={{ background: accent }}
      />
    </span>
  );
}

/** Theme picker pinned to the top-right corner of the window. */
export function ThemeSelector() {
  const { theme, themes, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    // Move focus to the active option so arrow keys work straight away.
    rootRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const choose = (id: string) => {
    setTheme(id);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]'),
    );
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus();
  };

  return (
    // Below the fullscreen map (z-[1100]) but above the dashboard and Leaflet panes.
    <div ref={rootRef} className="fixed right-4 top-4 z-[1050]">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        title="Change theme"
        className="flex items-center gap-2 rounded-full border border-white/15 bg-black/30 py-1.5 pl-2 pr-3 text-xs font-medium text-white/85 shadow-lg shadow-black/20 backdrop-blur-xl hover:bg-black/45 hover:text-white"
      >
        <PaletteIcon />
        <span>
          <span className="sr-only">Theme: </span>
          {theme.label}
        </span>
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label="Theme"
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-white/15 bg-black/55 p-1.5 shadow-xl shadow-black/40 backdrop-blur-xl"
        >
          <p className="px-2.5 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
            Theme
          </p>
          {themes.map((option) => {
            const isActive = option.id === theme.id;
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => choose(option.id)}
                className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left ${
                  isActive ? 'bg-white/[0.12]' : 'hover:bg-white/[0.08]'
                }`}
              >
                <span className="mt-0.5">
                  <Swatch theme={option} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-white/95">{option.label}</span>
                  <span className="block text-xs leading-snug text-white/60">
                    {option.description}
                  </span>
                </span>
                {isActive && <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/85" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
