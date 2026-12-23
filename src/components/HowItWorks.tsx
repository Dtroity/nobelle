import React from 'react';
import { CreditCard, MailCheck, UploadCloud } from 'lucide-react';

const STEPS = [
  {
    number: '1',
    title: 'Share the idea',
    description:
      "Upload drawings, sketches or photos and tell us a little about the story, your child's age and their favorite characters.",
    icon: UploadCloud,
    color: 'bg-[#FF6B4A]/15 text-[#FF6B4A]',
  },
  {
    number: '2',
    title: 'Pay securely online',
    description:
      'Choose your package and pay upfront by card, Apple Pay, Google Pay or PayPal. As soon as payment clears, our producers and animators get to work.',
    icon: CreditCard,
    color: 'bg-[#7C5CFF]/15 text-[#7C5CFF]',
  },
  {
    number: '3',
    title: 'Get your cartoon by email',
    description:
      'In 2 to 5 business days we email you a download link for the finished cartoon in Full HD or 4K. Watch it together on the TV, a tablet or a phone.',
    icon: MailCheck,
    color: 'bg-[#2EC4B6]/15 text-[#0F766E]',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-black text-[#1E1B4B] sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-base text-[#1E1B4B]/70">
            Three simple steps from a drawing or an idea to a finished cartoon in your inbox.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-3xl border border-[#1E1B4B]/10 bg-[#FFFBF5] p-7 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="font-display text-5xl font-black text-[#1E1B4B]/10">
                    0{step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#1E1B4B]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1E1B4B]/75">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
