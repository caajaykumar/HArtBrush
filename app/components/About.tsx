'use client';

import Image from 'next/image';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-6 px-5 lg:grid-cols-2 lg:gap-8">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            About HArtBrush
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            Art that feels like a quiet kind of bravery.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            HArtBrush is a modern painting brand created for spaces that hold emotion. Each canvas begins
            with a story—soft, elegant, intentional—then becomes a collectible piece that elevates the
            room without overpowering it.
          </p>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            The aesthetic is minimal yet expressive: blush warmth, muted lavender calm, charcoal depth,
            and subtle gold highlights.
          </p>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-[26px] border border-charcoal/10 bg-white/55 shadow-soft">
            <Image
              src="/img/2.jpg"
              alt="Artwork studio preview"
              width={1200}
              height={900}
              className="h-[420px] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
