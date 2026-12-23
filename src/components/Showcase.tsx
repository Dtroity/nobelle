import React from 'react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { STYLES } from '../data/catalog';
import { SHOWCASE } from '../data/showcase';

export const Showcase: React.FC = () => {
  return (
    <section id="showcase" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-black text-[#1E1B4B] sm:text-4xl">
            Watch drawings come to life
          </h2>
          <p className="mt-3 text-base text-[#1E1B4B]/70">
            Drag the slider left and right to compare the original artwork with the finished
            frame from the cartoon.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <BeforeAfterSlider
            beforeSrc={SHOWCASE.castle.before}
            afterSrc={SHOWCASE.castle.after}
            beforeAlt="Child's marker drawing of a pink castle and a little princess"
            afterAlt="Cinematic 3D animated frame of the princess in front of her fairytale castle"
            title="The Princess and Her Castle"
            subtitle="Marker drawing by a 7-year-old → a golden-hour fairytale scene in 3D."
            beforeLabel="Marker drawing"
            afterLabel="Final frame"
          />
          <BeforeAfterSlider
            beforeSrc={SHOWCASE.hero.before}
            afterSrc={SHOWCASE.hero.after}
            beforeAlt="Teen's pencil sketch of an anime hero with a sword on a rooftop"
            afterAlt="Anime film frame of the same hero with a glowing sword above a neon city"
            title="Rooftop Hero"
            subtitle="A 14-year-old's sketchbook character → an anime feature-film key frame."
            beforeLabel="Sketchbook page"
            afterLabel="Final frame"
          />
        </div>

        <div className="mt-14">
          <h3 className="font-display text-center text-xl font-extrabold text-[#1E1B4B]">
            Animation styles we create
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STYLES.map((style) => (
              <div
                key={style.id}
                className="rounded-3xl border border-[#1E1B4B]/10 bg-white p-5 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <div className="text-3xl">{style.emoji}</div>
                <h4 className="font-display mt-3 text-lg font-extrabold text-[#1E1B4B]">
                  {style.name}
                </h4>
                <span className="mt-0.5 inline-block text-xs font-semibold text-[#7C5CFF]">
                  {style.audience}
                </span>
                <p className="mt-2 text-sm text-[#1E1B4B]/70">{style.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
