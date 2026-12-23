import React, { useState } from 'react';
import { Clapperboard, Menu, Sparkles, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: 'Pricing' },
    { href: '#how-it-works', label: 'How it works' },
    { href: '#showcase', label: 'Examples' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E1B4B]/10 bg-[#FFFBF5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#FF9F43] text-white shadow-md shadow-[#FF6B4A]/25 transition-transform group-hover:scale-105">
            <Clapperboard className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-xl font-black tracking-tight text-[#1E1B4B]">
              Nobelle
            </span>
            <span className="block text-[11px] font-medium text-[#1E1B4B]/60">
              Animation Studio
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1E1B4B]/80 transition-colors hover:text-[#FF6B4A]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF6B4A] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#FF6B4A]/25 transition-all hover:bg-[#F25533] hover:shadow-lg"
          >
            <Sparkles className="h-4 w-4" />
            Order a cartoon
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E1B4B]/10 bg-white text-[#1E1B4B] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#1E1B4B]/10 bg-[#FFFBF5] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-base font-medium text-[#1E1B4B] hover:bg-[#1E1B4B]/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B4A] px-5 py-3 text-sm font-semibold text-white shadow-md"
            >
              <Sparkles className="h-4 w-4" />
              Order a cartoon
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
