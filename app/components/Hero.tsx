'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 50]);

  return (
    <section className="relative overflow-hidden">
      <motion.div
        style={{ y }}
        aria-hidden
        className="pointer-events-none absolute inset-x-[-120px] inset-y-[-160px]"
      >
        <div className="h-full w-full bg-[radial-gradient(820px_620px_at_18%_18%,rgba(231,185,198,0.40),transparent_60%),radial-gradient(720px_520px_at_84%_12%,rgba(189,181,232,0.40),transparent_60%),radial-gradient(820px_620px_at_55%_88%,rgba(200,166,106,0.18),transparent_62%),conic-gradient(from_210deg_at_55%_55%,rgba(31,31,34,0.10),rgba(251,248,244,0.0),rgba(31,31,34,0.08),rgba(251,248,244,0.0))]" />
      </motion.div>

      <div className="mx-auto grid min-h-[calc(100svh-72px)] w-full max-w-[1120px] items-center gap-7 px-5 py-14 md:py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/60 px-3 py-2 font-ui text-[13px] text-charcoal/75">
            Where Emotions Meet the Brush.
          </span>
          <h1 className="mt-4 font-display text-[clamp(40px,5.6vw,74px)] font-semibold leading-[1.02] tracking-[0.2px]">
            A <span className="bg-gradient-to-r from-blush to-lavender bg-clip-text text-transparent">luxury</span>{' '}
            modern art space—
            <br />
            calm, feminine, powerful.
          </h1>
          <p className="mt-4 max-w-[62ch] text-[15px] text-charcoal/75">
            HArtBrush is a boutique painting studio inspired by modern women and emotional color.
            Explore curated collections today—built to become a future-ready shop tomorrow.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#collection"
              className="inline-flex items-center justify-center rounded-full border border-gold/35 bg-[linear-gradient(135deg,rgba(231,185,198,0.6),rgba(189,181,232,0.55))] px-4 py-3 font-ui text-[14px] shadow-soft transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
            >
              Explore Art
            </a>
            <a
              href="#featured"
              className="inline-flex items-center justify-center rounded-full border border-charcoal/12 bg-white/70 px-4 py-3 font-ui text-[14px] shadow-soft transition hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
            >
              View Collection
            </a>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {['Premium textures', 'Gallery-first layout', 'Future-ready e-commerce'].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/60 px-3 py-2 font-ui text-[13px] text-charcoal/75"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="rounded-[28px] border border-charcoal/10 bg-white/55 p-4 shadow-soft backdrop-blur-xl">
          <div className="relative overflow-hidden rounded-[22px] border border-charcoal/10">
            <Image
              src="/img/1.jpg"
              alt="Featured artwork preview"
              width={900}
              height={900}
              priority
              className="h-[360px] w-full object-cover"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['New season: Soft Gold', 'Limited concepts'].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/60 px-3 py-2 font-ui text-[13px] text-charcoal/75"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
