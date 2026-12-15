import { ArrowRight, Clock, Compass, Sparkles } from 'lucide-react';
import { CompassVisual } from './CompassVisual';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <section className="animate-fade-slide-up mx-auto flex min-h-[100dvh] w-full max-w-2xl flex-col justify-between px-5 py-7 sm:px-8 sm:py-10">
      {/* Top Event Header */}
      <header className="flex flex-col items-center text-center">
        <div className="mb-5 flex items-center gap-3">
          <img
            src="/logo/rareminds-logo.png"
            alt="Rareminds"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </div>

        <p className="text-xs font-semibold tracking-[0.28em] text-[#D7BA83] uppercase">
          ANTARDRISTI
        </p>
        <p className="mt-1 text-sm font-medium tracking-wide text-[#BCC8D8]">
          Bangalore Development Authority
        </p>
        <div className="mt-3 inline-flex items-center rounded-full border border-[#D7BA83]/30 bg-[#17263B]/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#F1D9A7] uppercase">
          DAY 02 — LEADERSHIP EXPERIENCE
        </div>
      </header>

      {/* Centerpiece */}
      <main className="my-6 flex flex-col items-center text-center sm:my-8">
        <CompassVisual />

        <h1 className="font-display mt-5 text-3xl leading-tight font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl">
          The Human Side of Leadership
        </h1>

        <p className="mt-4 max-w-lg text-lg font-medium text-[#F1D9A7] sm:text-xl">
          What does your team get from you first?
        </p>

        <div className="mt-4 max-w-md space-y-2 text-sm leading-relaxed text-[#BCC8D8] sm:text-base">
          <p>Every leader responds differently when faced with a challenge.</p>
          <p>
            Explore five real-world situations and discover the leadership response
            you naturally reach for.
          </p>
        </div>

        {/* Experience Highlights */}
        <ul
          className="mt-7 grid w-full max-w-lg grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3"
          aria-label="Experience highlights"
        >
          <li className="flex items-center justify-center gap-2 rounded-xl border border-[#34445A]/80 bg-[#17263B]/75 px-3 py-2.5 text-xs font-medium text-[#F8FAFC]">
            <Compass className="h-4 w-4 shrink-0 text-[#D7BA83]" aria-hidden="true" />
            <span>5 Questions</span>
          </li>
          <li className="flex items-center justify-center gap-2 rounded-xl border border-[#34445A]/80 bg-[#17263B]/75 px-3 py-2.5 text-xs font-medium text-[#F8FAFC]">
            <Clock className="h-4 w-4 shrink-0 text-[#D7BA83]" aria-hidden="true" />
            <span>Approximately 3 Minutes</span>
          </li>
          <li className="flex items-center justify-center gap-2 rounded-xl border border-[#34445A]/80 bg-[#17263B]/75 px-3 py-2.5 text-xs font-medium text-[#F8FAFC]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#D7BA83]" aria-hidden="true" />
            <span>Personal Leadership Insight</span>
          </li>
        </ul>

        {/* Primary CTA */}
        <div className="mt-8 w-full max-w-sm">
          <button
            type="button"
            onClick={onStart}
            className="group flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D7BA83] to-[#F1D9A7] px-6 py-3.5 text-base font-semibold text-[#0B1424] shadow-[0_10px_30px_rgba(215,186,131,0.22)] transition-all duration-200 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D9A7] active:scale-[0.99]"
          >
            <span>Discover My Leadership Style</span>
            <ArrowRight
              className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </main>

      {/* Event Footer */}
      <footer className="border-t border-[#34445A]/60 pt-5 text-center text-xs text-[#BCC8D8]">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-medium text-[#F8FAFC]/90">
          <span>15 December 2026</span>
          <span aria-hidden="true" className="text-[#D7BA83]">•</span>
          <span>Bannerghatta Nature Camp</span>
        </div>
        <p className="mt-1.5 text-[11px] tracking-wider text-[#BCC8D8]/80 uppercase">
          Powered by Rareminds
        </p>
      </footer>
    </section>
  );
}
