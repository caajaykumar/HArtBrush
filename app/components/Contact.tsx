'use client';

import type { FormEvent } from 'react';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.14em] text-charcoal/60">
            Contact
          </p>
          <h2 className="mt-3 font-display text-[clamp(28px,3.2vw,44px)] leading-[1.12] tracking-[0.2px]">
            Let’s create something you can feel.
          </h2>
          <p className="mt-4 max-w-[70ch] text-[15px] text-charcoal/70">
            Send a message for collaborations, custom paintings, or collection inquiries.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <form
              className="rounded-[28px] border border-charcoal/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(255,255,255,0.58))] p-5 shadow-soft"
              action="#"
              method="post"
              onSubmit={(e: FormEvent<HTMLFormElement>) => e.preventDefault()}
            >
              <div className="mb-4">
                <label className="mb-2 block font-ui text-[12px] uppercase tracking-[0.12em] text-charcoal/70">
                  Name
                </label>
                <input
                  className="w-full rounded-2xl border border-charcoal/12 bg-ivory/75 px-4 py-3 text-[14px] outline-none transition focus:border-gold/60 focus:ring-4 focus:ring-gold/20"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>

              <div className="mb-4">
                <label className="mb-2 block font-ui text-[12px] uppercase tracking-[0.12em] text-charcoal/70">
                  Email
                </label>
                <input
                  className="w-full rounded-2xl border border-charcoal/12 bg-ivory/75 px-4 py-3 text-[14px] outline-none transition focus:border-gold/60 focus:ring-4 focus:ring-gold/20"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="mb-4">
                <label className="mb-2 block font-ui text-[12px] uppercase tracking-[0.12em] text-charcoal/70">
                  Message
                </label>
                <textarea
                  className="min-h-[120px] w-full resize-y rounded-2xl border border-charcoal/12 bg-ivory/75 px-4 py-3 text-[14px] outline-none transition focus:border-gold/60 focus:ring-4 focus:ring-gold/20"
                  name="message"
                  placeholder="Tell me about your space, mood, and size..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full border border-gold/35 bg-[linear-gradient(135deg,rgba(231,185,198,0.6),rgba(189,181,232,0.55))] px-4 py-3 font-ui text-[14px] shadow-soft transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(20,20,24,0.14)]"
              >
                Send Message
              </button>

              <p className="mt-3 text-[13px] text-charcoal/65">
                This form is UI-only for now; it’s ready to connect to an email service/API later.
              </p>
            </form>
          </Reveal>

          <Reveal>
            <aside className="rounded-[28px] border border-charcoal/10 bg-[radial-gradient(520px_300px_at_10%_0%,rgba(231,185,198,0.28),transparent_60%),radial-gradient(520px_300px_at_90%_20%,rgba(189,181,232,0.24),transparent_60%),rgba(255,255,255,0.55)] p-5 shadow-soft">
              <p className="font-display text-[18px] font-semibold tracking-[0.2px]">Connect</p>
              <p className="mt-2 text-[14px] text-charcoal/70">Email: hello@hartbrush.com</p>
              <p className="mt-1 text-[14px] text-charcoal/70">Instagram: @hartbrush</p>

              <div className="mt-4 h-[240px] overflow-hidden rounded-[22px] border border-charcoal/10 bg-[radial-gradient(220px_180px_at_30%_30%,rgba(231,185,198,0.58),transparent_60%),radial-gradient(240px_200px_at_70%_30%,rgba(189,181,232,0.52),transparent_60%),radial-gradient(260px_220px_at_55%_78%,rgba(200,166,106,0.20),transparent_65%),rgba(251,248,244,0.75)]" />
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
