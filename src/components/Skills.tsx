import { useState } from 'react';
import { Bot, Code2, Database, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS, type SkillCategoryId } from '../data/skills';
import { Reveal } from './Reveal';

type FilterOption = 'All' | SkillCategoryId;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Frontend', 'Backend', 'Database', 'AI', 'Tools'];

function getCategoryIcon(id: SkillCategoryId) {
  switch (id) {
    case 'Frontend':
      return Code2;
    case 'Backend':
      return Server;
    case 'Database':
      return Database;
    case 'AI':
      return Bot;
    case 'Tools':
      return Wrench;
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const visibleGroups =
    activeFilter === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeFilter);

  return (
    <section id="skills" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-400">Skills</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance sm:text-4xl">
                Full-stack engineering and AI toolkit
              </h2>
            </div>

            {/* Interactive Category Filter Control */}
            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-[#111114] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={isSelected}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${isSelected
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100'
                      }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const Icon = getCategoryIcon(group.id);
            return (
              <Reveal key={group.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col rounded-xl border border-zinc-800/90 bg-[#111114] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-blue-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-zinc-50">
                        {group.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {group.skills.length}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-zinc-400">{group.summary}</p>

                  <ul className="mt-5 divide-y divide-zinc-800/70 border-t border-zinc-800/70">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                      >
                        <span className="font-medium text-zinc-100">{skill.name}</span>
                        <span className="text-right text-xs text-zinc-500">{skill.focus}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
