'use client';

import { useEffect, useRef } from 'react';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectSection: (id: string) => void;
  links: Array<{ id: string; label: string; number: string }>;
}

export function MobileDrawer({ open, onClose, onSelectSection, links }: MobileDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-chapter-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Chapter navigation"
      className="fixed inset-0 z-[130] flex flex-col justify-between bg-[#0A0A0C]/95 px-6 py-6 text-[#F5F5F7] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="font-display text-lg font-semibold tracking-tight">APPLE</span>
          <span className="tech-label ml-3 text-[#86868B]">THE ART OF TECHNOLOGY</span>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-black"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav className="my-auto flex flex-col gap-3 py-6" aria-label="Chapters">
        {links.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onClose();
              onSelectSection(item.id);
            }}
            className="group flex items-baseline justify-between border-b border-white/10 py-2.5 text-left transition hover:border-white/40"
          >
            <span className="font-display text-2xl font-semibold tracking-tight text-white">
              {item.label}
            </span>
            <span className="tech-label text-[#86868B] group-hover:text-white">{item.number}</span>
          </button>
        ))}
      </nav>

      <p className="tech-label text-[#86868B]">
        Independent non-commercial exhibition · Think differently.
      </p>
    </div>
  );
}
