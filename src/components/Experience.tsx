import { JOURNEY_ENTRIES } from '../data/journey';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section id="experience" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">Experience &amp; Learning Journey</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance sm:text-4xl">
              Progression across full-stack engineering and AI systems
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12">
          {/* Subtle Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-zinc-800 sm:left-4"
          />

          <div className="space-y-8">
            {JOURNEY_ENTRIES.map((entry, idx) => (
              <Reveal key={entry.period} delay={idx * 0.05}>
                <div className="relative pl-10 sm:pl-12">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-[7px] h-2.5 w-2.5 rounded-full border-2 border-blue-500 bg-[#09090B] sm:left-[11px]"
                  />

                  <article className="rounded-xl border border-zinc-800/90 bg-[#111114] p-6 transition-colors duration-150 hover:border-zinc-700">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-lg font-semibold text-zinc-50">
                        {entry.role}
                      </h3>
                      <span className="font-mono text-xs text-blue-400 tabular-nums shrink-0">
                        {entry.period}
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-xs text-zinc-500">{entry.context}</p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {entry.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-zinc-800/70 pt-4">
                      {entry.outcomes.map((outcome) => (
                        <li key={outcome} className="text-sm text-zinc-300">
                          <span className="mr-2 text-blue-400" aria-hidden="true">
                            ·
                          </span>
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
