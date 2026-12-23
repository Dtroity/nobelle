import React from 'react';
import { Clapperboard, Mail, Phone, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#1E1B4B]/10 bg-[#1E1B4B] py-12 text-white/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B4A] text-white">
                <Clapperboard className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-black text-white">Nobelle Studio</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Custom cartoons and animated videos for kids, teens and families. Every finished
              video is delivered digitally by email.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-extrabold text-white">Contact us</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FF6B4A]" />
                <a href="mailto:hello@nobelle.studio" className="hover:text-white">
                  hello@nobelle.studio
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#2EC4B6]" />
                <span>Mon–Fri, 9am–6pm ET</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-extrabold text-white">Safe & secure</h4>
            <p className="mt-3 flex items-start gap-2 text-sm text-white/70">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD166]" />
              <span>
                Encrypted checkout. Your child's photos and drawings are used only to create your
                order and are never shared.
              </span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Nobelle Studio. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <a href="#faq" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#faq" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#faq" className="hover:text-white">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
