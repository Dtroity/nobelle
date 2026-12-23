import React from 'react';
import { ArrowRight, CheckCircle2, Mail, Sparkles, Wand2 } from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { SHOWCASE } from '../data/showcase';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FFD166]/30 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-[#7C5CFF]/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7C5CFF]/20 bg-[#7C5CFF]/10 px-4 py-1.5 text-xs font-semibold text-[#5B3EE8]">
            <Wand2 className="h-3.5 w-3.5" />
            Custom animation for kids and teens
          </div>

          <h1 className="font-display text-4xl leading-[1.12] font-black tracking-tight text-[#1E1B4B] sm:text-5xl lg:text-[54px]">
            Turn your child's drawings into a{' '}
            <span className="bg-gradient-to-r from-[#FF6B4A] via-[#FF8E53] to-[#7C5CFF] bg-clip-text text-transparent">
              real animated movie
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#1E1B4B]/75 sm:text-lg">
            Send us a drawing, a photo, or just the story your kid keeps telling. Our directors
            and animators craft a one-of-a-kind cartoon and deliver it straight to your inbox.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#order"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B4A] px-7 py-4 text-base font-bold text-white shadow-lg shadow-[#FF6B4A]/30 transition-all hover:bg-[#F25533] hover:shadow-xl"
            >
              <Sparkles className="h-5 w-5" />
              Create my cartoon
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#1E1B4B]/15 bg-white px-6 py-3.5 text-base font-semibold text-[#1E1B4B] transition-colors hover:border-[#1E1B4B]/30 hover:bg-[#1E1B4B]/5"
            >
              See pricing
            </a>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            <li className="flex items-center gap-2 text-sm font-medium text-[#1E1B4B]/85">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2EC4B6]" />
              <span>From $49, flat pricing</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-[#1E1B4B]/85">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B4A]" />
              <span>Ready in 2–5 days</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-[#1E1B4B]/85">
              <Mail className="h-4 w-4 shrink-0 text-[#7C5CFF]" />
              <span>HD/4K delivered by email</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-[2rem] border border-[#1E1B4B]/10 bg-white p-4 shadow-2xl shadow-[#1E1B4B]/10 sm:p-5">
            <BeforeAfterSlider
              eager
              beforeSrc={SHOWCASE.dragon.before}
              afterSrc={SHOWCASE.dragon.after}
              beforeAlt="Child's colored-pencil drawing of a green dragon in space"
              afterAlt="Cinematic animated frame of the same green dragon flying through a nebula"
              title="Drag the slider to see the magic"
              subtitle="A notebook doodle becomes a frame from a feature-quality animated film."
              beforeLabel="Drawing on paper"
              afterLabel="Final animation"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
