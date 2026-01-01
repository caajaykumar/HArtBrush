'use client';

import { Sparkles, PencilLine, Palette, BadgeCheck } from 'lucide-react';
import Reveal from './Reveal';
import { processSteps } from '../lib/data';

const icons = [Sparkles, PencilLine, Palette, BadgeCheck];

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            Art Process
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            From feeling to final canvas.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            Minimal steps, intentional movement, and a slow premium rhythm.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, idx) => {
            const Icon = icons[idx] ?? Sparkles;
            return (
              <Reveal key={s.id} delay={Math.min(idx * 0.04, 0.16)}>
                <div className="rounded-[26px] border border-charcoal/10 bg-white/70 p-4 shadow-soft">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-charcoal/10 bg-[linear-gradient(135deg,rgba(231,185,198,0.55),rgba(189,181,232,0.46))] shadow-soft">
                      <Icon className="h-5 w-5 text-charcoal/80" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-charcoal/10 bg-white/60 px-3 py-2 font-ui text-[13px] text-charcoal/75">
                      Step
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[18px]">{s.title}</h3>
                  <p className="mt-2 text-[14px] text-charcoal/70">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
