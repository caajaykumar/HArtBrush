'use client';

import { Lock, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

export default function ComingSoon() {
  return (
    <section id="shop" className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            Coming Soon — Shop
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            Soon: originals, prints, and custom orders.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            Soon you’ll be able to order original and custom paintings online—complete with secure
            checkout, user accounts, and a custom brief form.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[28px] border border-charcoal/10 bg-white/55 p-5 shadow-soft backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-charcoal/10 bg-white/65 shadow-soft">
                    <Lock className="h-5 w-5 text-charcoal/80" />
                  </span>
                  <div>
                    <p className="font-display text-[18px] font-semibold tracking-[0.2px]">
                      Storefront
                    </p>
                    <p className="text-[14px] text-charcoal/70">
                      Originals, curated drops, and limited editions
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/60 px-3 py-2 font-ui text-[13px] text-charcoal/75">
                  <Sparkles className="h-4 w-4 text-gold" />
                  Coming Soon
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-charcoal/12 bg-white/70 px-4 py-3 font-ui text-[14px] shadow-soft transition hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
                >
                  Request a custom piece
                </a>
                <a
                  href="#collection"
                  className="inline-flex items-center justify-center rounded-full border border-gold/35 bg-[linear-gradient(135deg,rgba(231,185,198,0.6),rgba(189,181,232,0.55))] px-4 py-3 font-ui text-[14px] shadow-soft transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
                >
                  Browse concepts
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-[28px] border border-charcoal/10 bg-white/55 p-5 shadow-soft backdrop-blur-xl">
              <p className="font-display text-[18px] font-semibold tracking-[0.2px]">
                Future-ready features
              </p>
              <div className="mt-3 grid gap-2">
                {[
                  'Dynamic artwork data',
                  'User accounts',
                  'Cart + payments',
                  'Custom order flow',
                ].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-full border border-charcoal/10 bg-white/60 px-3 py-2 font-ui text-[13px] text-charcoal/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
