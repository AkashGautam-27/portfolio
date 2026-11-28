import { useState } from 'react';
import { Reveal } from './Reveal';
import { SKILL_CATEGORIES, TECH_BUBBLES, type SkillCategory, type TechBubble } from '../data/skills';

function TechIcon({ iconId, color }: { iconId: string; color: string }) {
  switch (iconId) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
          <circle cx="12" cy="12" r="10.5" fill="#000000" stroke="#52525B" strokeWidth="1.2" />
          <path
            d="M8.5 7.5v9M15.5 7.5v9M8.5 8l7 8.5"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect width="22" height="22" x="1" y="1" rx="4" fill="#3178C6" />
          <text
            x="12"
            y="15.5"
            fill="#FFFFFF"
            fontSize="10"
            fontFamily="system-ui, sans-serif"
            fontWeight="bold"
            textAnchor="middle"
          >
            TS
          </text>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect width="22" height="22" x="1" y="1" rx="4" fill="#F7DF1E" />
          <text
            x="12"
            y="15.5"
            fill="#000000"
            fontSize="10"
            fontFamily="system-ui, sans-serif"
            fontWeight="bold"
            textAnchor="middle"
          >
            JS
          </text>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <path
            d="M12 2.5l8 4.6v9.2l-8 4.6-8-4.6V7.1z"
            strokeLinejoin="round"
          />
          <path d="M12 2.5v9.2M20 7.1l-8 4.6M4 7.1l8 4.6" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect width="22" height="22" x="1" y="1" rx="4" fill="#18181B" stroke="#3F3F46" strokeWidth="1" />
          <text
            x="12"
            y="15"
            fill="#E4E4E7"
            fontSize="8.5"
            fontFamily="system-ui, sans-serif"
            fontWeight="bold"
            letterSpacing="-0.5"
            textAnchor="middle"
          >
            EX
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path
            d="M12 2C12 2 6.5 7.5 6.5 13.5C6.5 17.5 9 21.5 12 22C15 21.5 17.5 17.5 17.5 13.5C17.5 7.5 12 2 12 2Z"
            fill="#47A248"
            opacity="0.85"
          />
          <path d="M12 2.5v19" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <path d="M12 3l9 4.5-9 4.5-9-4.5z" strokeLinejoin="round" />
          <path d="M3 11.5l9 4.5 9-4.5" strokeLinejoin="round" />
          <path d="M3 16l9 4.5 9-4.5" strokeLinejoin="round" />
        </svg>
      );
    case 'langchain':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.7">
          <path
            d="M9.5 14.5l-3 3a4.2 4.2 0 01-6-6l3-3a4.2 4.2 0 016 0"
            strokeLinecap="round"
          />
          <path
            d="M14.5 9.5l3-3a4.2 4.2 0 016 6l-3 3a4.2 4.2 0 01-6 0"
            strokeLinecap="round"
          />
          <path d="M8.5 15.5l7-7" strokeLinecap="round" />
        </svg>
      );
    case 'langgraph':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="13" rx="2" strokeLinejoin="round" />
          <path d="M8 20l4-3 4 3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 12l3-3 4 4 3-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'multi-agent':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="12" rx="2" strokeLinejoin="round" />
          <path d="M8 20h8M12 16v4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="10" r="1.2" fill={color} />
          <circle cx="15.5" cy="10" r="1.2" fill={color} />
          <path d="M10.5 12.5h3" strokeLinecap="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.5">
          <path
            d="M2 13.5c1 3.5 4 6.5 9 6.5 6.5 0 10-4.5 10.5-8.5 0 0-1.5-.5-3.5 0-1-1.5-2.5-1.5-4-1.5H3.5a1.5 1.5 0 00-1.5 1.5v2z"
            strokeLinejoin="round"
          />
          <rect x="5" y="8" width="2.5" height="2" fill={color} />
          <rect x="8.5" y="8" width="2.5" height="2" fill={color} />
          <rect x="12" y="8" width="2.5" height="2" fill={color} />
          <rect x="8.5" y="5.2" width="2.5" height="2" fill={color} />
          <rect x="12" y="5.2" width="2.5" height="2" fill={color} />
        </svg>
      );
    case 'aws-s3':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <path
            d="M6.5 19a4.5 4.5 0 01-.5-8.9 6 6 0 0111.4-2.1A4.5 4.5 0 0118.5 19z"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect width="22" height="22" x="1" y="1" rx="4" fill="#EA580C" opacity="0.9" />
          <path
            d="M8 17s1.5 1 4 1 4-1 4-1M9 13.5c1 .5 2 .5 3 0s2-.5 3 0M10 10c.8.3 1.6.3 2.4 0"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M12 5c-.5 1-1.5 1.5-.5 3" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <rect width="22" height="22" x="1" y="1" rx="5" fill="#00599C" />
          <text
            x="12"
            y="15"
            fill="#FFFFFF"
            fontSize="8.5"
            fontFamily="system-ui, sans-serif"
            fontWeight="bold"
            textAnchor="middle"
          >
            C++
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill={color}>
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
        </svg>
      );
    case 'redux':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
        </svg>
      );
    case 'git-github':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="9" r="2.5" />
          <path d="M6 8.5v7M8.5 7.5L15.5 8" strokeLinecap="round" />
        </svg>
      );
    case 'rest-jwt':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.6">
          <rect x="5" y="10" width="14" height="10" rx="2" strokeLinejoin="round" />
          <path d="M8 10V6.5a4 4 0 018 0V10" strokeLinecap="round" />
          <circle cx="12" cy="15" r="1.5" fill={color} />
        </svg>
      );
    case 'vercel-render':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={color} strokeWidth="1.8">
          <path d="M12 4l8 14H4z" strokeLinejoin="round" />
          <path d="M7 18l5-9 5 9" strokeLinejoin="round" opacity="0.6" />
        </svg>
      );
    default:
      return (
        <div className="h-4 w-4 rounded-full" style={{ backgroundColor: color }} />
      );
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('All Tech');
  const [hoveredBubble, setHoveredBubble] = useState<string | null>(null);

  return (
    <section id="skills" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
                Skills &amp; Bubble Logos
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Hover or tap any floating tech bubble to highlight its proficiency level.
              </p>
            </div>

            {/* Filter Pills */}
            <div
              role="group"
              aria-label="Filter skills by technology domain"
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-zinc-800/80 bg-[#101016]/90 p-1.5 backdrop-blur-md"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20'
                        : 'text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-200'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Floating Tech Bubbles Card Container */}
        <div className="mt-10">
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-b from-[#10111A]/95 via-[#0C0D14]/90 to-[#08080C] p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
              {/* Subtle ambient lighting glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[32rem] rounded-full bg-indigo-500/10 blur-[110px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-80 rounded-full bg-purple-500/10 blur-[110px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-10 h-56 w-56 rounded-full bg-cyan-500/5 blur-[90px]"
              />

              {/* Floating Tech Bubbles Cloud */}
              <div className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-4.5 py-4">
                {TECH_BUBBLES.map((bubble: TechBubble) => {
                  const matchesFilter =
                    activeFilter === 'All Tech' || bubble.categories.includes(activeFilter as any);
                  const isHovered = hoveredBubble === bubble.id;

                  return (
                    <div
                      key={bubble.id}
                      onMouseEnter={() => setHoveredBubble(bubble.id)}
                      onMouseLeave={() => setHoveredBubble(null)}
                      onClick={() => setHoveredBubble(bubble.id)}
                      className={`group relative flex items-center gap-3.5 rounded-full border bg-[#0C0D15]/95 px-5 py-3 transition-all duration-200 cursor-pointer backdrop-blur-sm select-none ${
                        bubble.borderClass
                      } ${bubble.glowClass} ${
                        matchesFilter
                          ? 'opacity-100 scale-100'
                          : 'opacity-25 grayscale scale-95 pointer-events-none'
                      } ${
                        isHovered
                          ? '-translate-y-1 scale-[1.04] shadow-xl'
                          : 'hover:-translate-y-1 hover:scale-[1.03]'
                      }`}
                      style={{
                        boxShadow: isHovered
                          ? `0 0 25px ${bubble.color}33, inset 0 0 12px ${bubble.color}15`
                          : undefined,
                      }}
                    >
                      {/* Tech Logo / Icon */}
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-110">
                        <TechIcon iconId={bubble.iconId} color={bubble.color} />
                      </div>

                      {/* Name & Proficiency Level */}
                      <div className="flex flex-col text-left leading-tight">
                        <span className="font-display text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
                          {bubble.name}
                        </span>
                        <span
                          className={`text-[11px] font-medium transition-colors ${
                            isHovered
                              ? 'text-zinc-200 font-semibold'
                              : 'text-zinc-400 group-hover:text-zinc-300'
                          }`}
                        >
                          {bubble.level}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
