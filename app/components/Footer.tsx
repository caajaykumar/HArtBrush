'use client';

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 py-10 md:py-12">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 text-charcoal/70">
        <p className="text-[14px]">
          © {new Date().getFullYear()} HArtBrush. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#top"
            className="inline-flex items-center justify-center rounded-full border border-charcoal/12 bg-white/70 px-4 py-2 font-ui text-[13px] shadow-soft transition hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
          >
            Back to top
          </a>
          <a
            href="#shop"
            className="inline-flex items-center justify-center rounded-full border border-charcoal/12 bg-white/70 px-4 py-2 font-ui text-[13px] shadow-soft transition hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
          >
            Shop (Coming Soon)
          </a>
        </div>
      </div>
    </footer>
  );
}
