import { GraduationCap, Layers, Target } from 'lucide-react';
import { PROFILE_STATS } from '../data/journey';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">About</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance sm:text-4xl">
              Engineering reliable systems from database schema to user interface
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-zinc-300">
              <p>
                I&apos;m Akash Gautam, a Full Stack Developer focused on designing resilient web
                applications and intelligent multi-agent AI tools. Whether I am wiring real-time
                Socket.IO dispatch rooms or building LangGraph agent pipelines, I care deeply about
                clean architecture, predictable state management, and sub-second responsiveness.
              </p>

            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="space-y-5 rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <div className="flex items-start gap-3.5">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-100">Education</h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    B.Tech in Computer Science &amp; Engineering — Core focus in Data Structures,
                    Operating Systems, DBMS, and CN.
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-800/80 pt-5 flex items-start gap-3.5">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-100">
                    Development Interests
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Real-time WebSocket architectures, TypeScript full-stack frameworks, Java Spring
                    Boot services, and RAG-powered AI agents.
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-800/80 pt-5 flex items-start gap-3.5">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-100">Career Goals</h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Joining a high-ownership engineering team to build scalable consumer or
                    AI-native products with measurable user impact.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4-Column Statistics Strip */}
        <Reveal delay={0.14}>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PROFILE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5 transition-colors duration-150 hover:border-zinc-700"
              >
                <p className="font-display text-3xl font-bold tracking-tight text-zinc-50 tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
