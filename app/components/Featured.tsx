'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { featured } from '../lib/data';

export default function Featured() {
  return (
    <section id="featured" className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            Featured Artwork
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            Premium highlights for collectors.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            Large visuals, elegant typography overlays, and a boutique-gallery feel.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <motion.article
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              className="group relative min-h-[470px] overflow-hidden rounded-[30px] border border-charcoal/10 shadow-soft"
            >
              <Image
                src={featured[0].imageSrc}
                alt={featured[0].title}
                width={1400}
                height={1000}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-charcoal/10 to-charcoal/60" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                <p className="font-ui text-[12px] uppercase tracking-[0.12em] text-ivory/80">
                  {featured[0].note}
                </p>
                <p className="mt-1 font-display text-[26px] leading-[1.1] tracking-[0.2px]">
                  {featured[0].title}
                </p>
              </div>
            </motion.article>
          </Reveal>

          <div className="grid gap-4">
            {featured.slice(1).map((f, idx) => (
              <Reveal key={f.id} delay={Math.min(idx * 0.05, 0.15)}>
                <motion.article
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                  className="group relative min-h-[146px] overflow-hidden rounded-[26px] border border-charcoal/10 shadow-soft"
                >
                  <Image
                    src={f.imageSrc}
                    alt={f.title}
                    width={1200}
                    height={700}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-charcoal/10 to-charcoal/60" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                    <p className="font-ui text-[12px] uppercase tracking-[0.12em] text-ivory/80">
                      {f.note}
                    </p>
                    <p className="mt-1 font-display text-[20px] leading-[1.1] tracking-[0.2px]">
                      {f.title}
                    </p>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
