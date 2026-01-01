'use client';

import Link from 'next/link';
import { Brush } from 'lucide-react';

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Collection', href: '#collection' },
  { label: 'Featured', href: '#featured' },
  { label: 'Process', href: '#process' },
  { label: 'Shop', href: '#shop' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 px-5 py-3">
        <Link href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-charcoal/10 bg-white/70 shadow-soft">
            <Brush className="h-5 w-5 text-charcoal/80" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[18px] font-semibold tracking-[0.2px]">
              HArtBrush
            </span>
            <span className="block font-ui text-[11px] uppercase tracking-[0.14em] text-charcoal/65">
              Modern Art · Boutique Studio
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="rounded-full border border-transparent px-3 py-2 font-ui text-[13px] text-charcoal/70 transition hover:border-charcoal/10 hover:bg-white/60"
            >
              {i.label}
            </a>
          ))}
        </nav>

        <a
          href="#collection"
          className="inline-flex items-center justify-center rounded-full border border-charcoal/10 bg-white/70 px-4 py-2 font-ui text-[13px] shadow-soft transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
        >
          Explore
        </a>
      </div>
    </header>
  );
}
