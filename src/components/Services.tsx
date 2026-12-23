import React from 'react';
import { Check, Clock, Film, Sparkles } from 'lucide-react';
import { PACKAGES, ServicePackage, formatPrice } from '../data/catalog';

interface ServicesProps {
  selectedPackageId: string;
  onSelectPackage: (pkgId: string) => void;
}

const ACCENT_STYLES: Record<ServicePackage['accent'], { ring: string; badge: string; btn: string }> = {
  teal: {
    ring: 'hover:border-[#2EC4B6]/60',
    badge: 'bg-[#2EC4B6]/15 text-[#0F766E]',
    btn: 'bg-[#1E1B4B] hover:bg-[#312E81] text-white',
  },
  coral: {
    ring: 'border-[#FF6B4A]/50 shadow-xl shadow-[#FF6B4A]/10',
    badge: 'bg-[#FF6B4A] text-white',
    btn: 'bg-[#FF6B4A] hover:bg-[#F25533] text-white',
  },
  violet: {
    ring: 'hover:border-[#7C5CFF]/60',
    badge: 'bg-[#7C5CFF] text-white',
    btn: 'bg-[#7C5CFF] hover:bg-[#6441F5] text-white',
  },
  amber: {
    ring: 'hover:border-[#F59E0B]/60',
    badge: 'bg-[#FFD166]/40 text-[#92400E]',
    btn: 'bg-[#1E1B4B] hover:bg-[#312E81] text-white',
  },
};

export const Services: React.FC<ServicesProps> = ({ selectedPackageId, onSelectPackage }) => {
  const handlePick = (id: string) => {
    onSelectPackage(id);
    const el = document.getElementById('order');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD166]/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#92400E]">
            <Sparkles className="h-3.5 w-3.5" />
            Packages & pricing
          </span>
          <h2 className="font-display mt-3 text-3xl font-black text-[#1E1B4B] sm:text-4xl">
            Choose your cartoon package
          </h2>
          <p className="mt-3 text-base text-[#1E1B4B]/70">
            Simple, flat pricing with no hidden fees. Pick a package, upload your materials and
            pay online. We start working right away.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg) => {
            const style = ACCENT_STYLES[pkg.accent];
            const isSelected = selectedPackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col rounded-3xl border-2 bg-white p-6 transition-all ${
                  isSelected
                    ? 'border-[#FF6B4A] ring-4 ring-[#FF6B4A]/15'
                    : `border-[#1E1B4B]/10 ${style.ring}`
                }`}
              >
                {pkg.badge && (
                  <span
                    className={`absolute -top-3.5 left-6 rounded-full px-3.5 py-1 text-xs font-bold shadow-sm ${style.badge}`}
                  >
                    {pkg.badge}
                  </span>
                )}

                <div className="mb-4">
                  <h3 className="font-display text-xl font-black text-[#1E1B4B]">{pkg.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#1E1B4B]/60">{pkg.tagline}</p>
                </div>

                <div className="mb-4 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-black text-[#1E1B4B]">
                    {formatPrice(pkg.price)}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#1E1B4B]/75">{pkg.description}</p>

                <div className="my-4 flex flex-wrap gap-2 border-y border-[#1E1B4B]/10 py-3 text-xs font-medium text-[#1E1B4B]/75">
                  <span className="inline-flex items-center gap-1">
                    <Film className="h-3.5 w-3.5 text-[#7C5CFF]" />
                    {pkg.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#2EC4B6]" />
                    {pkg.turnaround}
                  </span>
                </div>

                <ul className="mb-6 flex-1 space-y-2.5 text-sm text-[#1E1B4B]/85">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2EC4B6]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handlePick(pkg.id)}
                  className={`w-full cursor-pointer rounded-2xl px-4 py-3 text-sm font-bold transition-all ${style.btn}`}
                >
                  {isSelected ? 'Selected: continue to order' : 'Choose this package'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl border border-[#7C5CFF]/20 bg-[#7C5CFF]/5 p-5 text-center text-sm text-[#1E1B4B]/80 sm:px-8">
          <strong className="font-semibold text-[#1E1B4B]">
            Preschools, schools, camps and graduations:
          </strong>{' '}
          we also create group cartoons featuring a whole class or team. Mention it in your order
          and we'll send a custom quote. Everything is delivered digitally by email, nothing is
          shipped.
        </div>
      </div>
    </section>
  );
};
