import { Award, CheckCircle2, Flame, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, LEETCODE_BREAKDOWN } from '../data/journey';
import { Reveal } from './Reveal';

const CERTIFICATIONS = [
  {
    title: 'Full-Stack Web Engineering & System Architecture',
    issuer: 'Next.js, Node.js, MongoDB & Real-Time WebSockets',
    year: '2026',
  },
  {
    title: 'Generative AI & Multi-Agent Orchestration',
    issuer: 'LangChain, LangGraph, RAG Pipelines & LLM Tooling',
    year: '2026',
  },
  {
    title: 'Java Backend & Data Structures Specialization',
    issuer: 'Spring Boot, RESTful APIs & Algorithmic Problem Solving',
    year: '2026',
  },
];

function getAchievementIcon(index: number) {
  switch (index) {
    case 0:
      return Trophy;
    case 1:
      return Flame;
    case 2:
      return CheckCircle2;
    default:
      return Award;
  }
}

export function Achievements() {
  return (
    <section id="achievements" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">Achievements &amp; Credentials</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance sm:text-4xl">
              Algorithmic rigor, streaks, and verified milestones
            </h2>
          </div>
        </Reveal>

        {/* Highlight Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = getAchievementIcon(idx);
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111114] p-6 transition-colors duration-150 hover:border-zinc-700">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-zinc-500">{item.category}</span>
                      <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-50 tabular-nums">
                      {item.metric}
                    </p>
                    <h3 className="mt-2 font-display text-base font-semibold text-zinc-100">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Lower Split: LeetCode Tabular Breakdown & Technical Certifications */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="h-full rounded-xl border border-zinc-800/90 bg-[#111114] p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-zinc-50">
                  LeetCode Problem Distribution
                </h3>
                <span className="font-mono text-xs text-blue-400 tabular-nums">450+ Total</span>
              </div>
              <p className="mt-1.5 text-sm text-zinc-400">
                Primary language: Java — focused on optimal time/space complexity.
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800 text-xs text-zinc-500">
                      <th className="py-2 font-medium">Difficulty</th>
                      <th className="py-2 text-right font-medium">Solved</th>
                      <th className="py-2 text-right font-medium">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70">
                    {LEETCODE_BREAKDOWN.map((row) => (
                      <tr key={row.tier}>
                        <td className="py-3 font-medium text-zinc-200">{row.tier}</td>
                        <td className="py-3 text-right font-mono text-zinc-100 tabular-nums">
                          {row.count}
                        </td>
                        <td className="py-3 text-right font-mono text-zinc-400 tabular-nums">
                          {row.share}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="h-full rounded-xl border border-zinc-800/90 bg-[#111114] p-6">
              <h3 className="font-display text-lg font-semibold text-zinc-50">
                Technical Certifications &amp; Focus Areas
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Structured engineering credentials backing hands-on full-stack and AI projects.
              </p>

              <ul className="mt-5 divide-y divide-zinc-800/70">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-zinc-100">{cert.title}</p>
                      <p className="text-xs text-zinc-400">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
