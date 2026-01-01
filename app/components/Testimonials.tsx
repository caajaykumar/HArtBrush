'use client';

import Reveal from './Reveal';
import { testimonials } from '../lib/data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            Loved for its calm, expressive presence.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            Soft pastel cards with slow fade-in reveals.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <Reveal key={t.name} delay={Math.min(idx * 0.05, 0.18)}>
              <figure className="rounded-[26px] border border-charcoal/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.74),rgba(255,255,255,0.58))] p-5 shadow-soft">
                <p className="text-[15px] text-charcoal/75">“{t.quote}”</p>
                <figcaption className="mt-4 font-ui text-[13px] uppercase tracking-[0.06em] text-charcoal/70">
                  {t.name} · {t.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
