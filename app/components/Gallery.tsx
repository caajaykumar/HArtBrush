'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { artworks } from '../lib/data';

export default function Gallery() {
  return (
    <section id="collection" className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            Art Gallery
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            A gallery grid—crafted for future e-commerce.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            Today this is a curated static collection. Tomorrow, it can become a dynamic listing with
            pricing, stock, checkout, and custom orders.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {artworks.map((a, idx) => (
            <Reveal key={a.id} delay={Math.min(idx * 0.03, 0.18)}>
              <motion.article
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                className="group relative min-h-[220px] overflow-hidden rounded-[26px] border border-charcoal/10 bg-white/55 shadow-soft"
              >
                <Image
                  src={a.imageSrc}
                  alt={a.title}
                  width={900}
                  height={900}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-charcoal/0 via-charcoal/10 to-charcoal/55" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                  <p className="font-ui text-[12px] uppercase tracking-[0.12em] text-ivory/80">
                    {a.tag}
                  </p>
                  <h3 className="mt-1 font-display text-[18px] font-semibold tracking-[0.2px]">
                    {a.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-ivory/80">{a.mood}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
