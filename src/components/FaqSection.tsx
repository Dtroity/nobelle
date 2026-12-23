import React, { useState } from 'react';
import { ChevronDown, HeartHandshake, Lightbulb } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-black text-[#1E1B4B] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-[#1E1B4B]/70">
            Everything parents usually want to know before ordering.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#1E1B4B]/10 bg-[#FFFBF5]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-extrabold text-[#1E1B4B] sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF6B4A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#1E1B4B]/10 px-6 py-4 text-sm leading-relaxed text-[#1E1B4B]/80">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#FFD166]/60 bg-[#FFD166]/15 p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD166]/50 text-[#92400E]">
              <Lightbulb className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-black text-[#1E1B4B]">
              Tips for the best result
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1E1B4B]/80">
              Photograph the drawing flat in even daylight, without glare or harsh shadows, holding
              your phone parallel to the paper. If you'd like the hero to look like your child, add
              1–2 clear portrait photos where their face and smile are easy to see.
            </p>
          </div>

          <div className="rounded-3xl border border-[#2EC4B6]/35 bg-[#2EC4B6]/10 p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2EC4B6]/25 text-[#0F766E]">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-black text-[#1E1B4B]">
              Why it makes the best gift
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1E1B4B]/80">
              Toys get forgotten, but a cartoon where their own drawing comes alive, or where they
              star as the hero, becomes a family keepsake. It's easy to share with grandparents and
              rewatch every birthday.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
