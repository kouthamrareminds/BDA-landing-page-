import { useEffect, useState } from 'react';
import {
  LEADERSHIP_ORDER,
  LEADERSHIP_PROFILES,
  type LeadershipKey,
} from '../data/leadershipTypes';
import type { ScoresMap } from '../utils/scoring';
import { LeadershipIcon } from './LeadershipIcon';

interface ResultScreenProps {
  participantName: string;
  scores: ScoresMap;
  topKeys: LeadershipKey[];
}

export function ResultScreen({
  participantName,
  scores,
  topKeys,
}: ResultScreenProps) {
  const [animateBars, setAnimateBars] = useState(false);
  const isTie = topKeys.length > 1;

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setAnimateBars(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="animate-fade-slide-up mx-auto flex min-h-[100dvh] w-full max-w-2xl flex-col justify-between px-5 py-8 sm:px-8 sm:py-12">
      <div>
        {/* Top Branding */}
        <div className="flex flex-col items-center text-center">
          <img
            src="/logo/rareminds-logo.png"
            alt="Rareminds"
            className="h-7 w-auto object-contain sm:h-8"
          />
          <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-[#D7BA83] uppercase">
            ANTARDRISTI • THE HUMAN SIDE OF LEADERSHIP
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
            {isTie ? 'Your Leadership Responses' : 'Your Leadership Identity'}
          </h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-[#BCC8D8]">
            {participantName}, here is what your team naturally gets from you first.
          </p>
          {isTie && (
            <p className="mt-2 max-w-lg text-sm text-[#F1D9A7]">
              Both responses were equally dominant across these five situations.
            </p>
          )}
        </div>

        {/* Dominant Identity Card(s) */}
        <div className="mt-7 space-y-4">
          {topKeys.map((key) => {
            const profile = LEADERSHIP_PROFILES[key];
            return (
              <article
                key={profile.key}
                className="rounded-2xl border bg-[#17263B]/95 p-5 shadow-xl sm:p-7"
                style={{ borderColor: `${profile.color}66` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: profile.colorSoft,
                      borderColor: `${profile.color}55`,
                    }}
                  >
                    <LeadershipIcon type={profile.key} color={profile.color} size={30} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                        {profile.name}
                      </h2>
                      <span
                        className="rounded-full px-3 py-0.5 text-xs font-semibold"
                        style={{
                          backgroundColor: profile.colorSoft,
                          color: profile.color,
                        }}
                      >
                        {scores[profile.key]}/5
                      </span>
                    </div>
                    <p className="mt-1.5 text-base text-[#BCC8D8]">
                      {profile.description}
                    </p>
                  </div>
                </div>

                {/* Recommended Action */}
                <div className="mt-5 rounded-xl border border-[#34445A]/80 bg-[#101D30]/90 p-4">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D7BA83] uppercase">
                    Recommended Leadership Action
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#F8FAFC] sm:text-base">
                    {profile.recommendedAction}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* All Four Scores Breakdown */}
        <div className="mt-6 rounded-2xl border border-[#34445A] bg-[#17263B]/75 p-5 sm:p-6">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-[#D7BA83] uppercase">
            Your Score Breakdown
          </h2>
          <div className="mt-4 space-y-4">
            {LEADERSHIP_ORDER.map((key) => {
              const profile = LEADERSHIP_PROFILES[key];
              const score = scores[key];
              const percent = (score / 5) * 100;
              const isTop = topKeys.includes(key);

              return (
                <div key={key}>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2.5">
                      <LeadershipIcon type={key} color={profile.color} size={18} />
                      <span
                        className={`font-medium ${
                          isTop ? 'text-[#F8FAFC]' : 'text-[#BCC8D8]'
                        }`}
                      >
                        {profile.name}
                      </span>
                    </div>
                    <span className="font-semibold text-[#F8FAFC] tabular-nums">
                      {score}/5
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#101D30] ring-1 ring-[#34445A]/60">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: animateBars ? `${percent}%` : '0%',
                        backgroundColor: profile.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reflection Closing Message */}
        <p className="mt-6 rounded-xl border border-[#34445A]/60 bg-[#101D30]/70 px-4 py-3.5 text-center text-xs leading-relaxed text-[#BCC8D8] sm:text-sm">
          Your result reflects your first responses across five workplace situations.
          It is an opportunity for reflection, not a judgement or validated personality
          assessment.
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-8 border-t border-[#34445A]/60 pt-5 text-center">
        <p className="text-sm font-medium text-[#F1D9A7]">
          Thank you for being part of ANTARDRISTI.
        </p>
        <p className="mt-1 text-[11px] tracking-wider text-[#BCC8D8]/80 uppercase">
          Powered by Rareminds
        </p>
      </footer>
    </section>
  );
}
