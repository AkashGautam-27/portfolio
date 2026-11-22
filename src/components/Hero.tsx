import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, Download, Github, Linkedin, Mail, Play } from 'lucide-react';

interface TerminalTab {
  id: 'profile';
  filename: string;
  code: string[];
  traceOutput: string[];
}

const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'profile',
    filename: 'developer.json',
    code: [
      '{',
      '  "name": "Akash Gautam",',
      '  "role": "Full Stack Developer",',
      '  "focus": ["Scalable Web Apps", "Multi-Agent AI", "Real-Time Systems"],',
      '  "coreStack": ["TypeScript", "Next.js", "Node.js", "Java", "LangGraph"],',
      '  "problemSolving": "150+ LeetCode · 50+ Day Streak",',
      '  "openToWork": true',
      '}',
    ],
    traceOutput: [
      '[check] TypeScript strict mode: passed',
      '[check] Full-stack & AI workflow readiness: verified',
      '[contact] sde.akash27@gmail.com',
    ],
  },
];

export function Hero() {
  const [activeTabId, setActiveTabId] = useState<TerminalTab['id']>('profile');
  const [showTrace, setShowTrace] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeTab = TERMINAL_TABS.find((tab) => tab.id === activeTabId) ?? TERMINAL_TABS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('pyarabaccha2031@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = 'mailto:pyarabaccha2031@gmail.com';
    }
  };

  return (
    <section id="home" className="relative overflow-hidden border-b border-zinc-800/80">
      {/* Subtle Ambient Radial Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-blue-400">
              Available for Opportunities
              <span className="mx-2 text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="text-zinc-400">Full-Stack &amp; AI Engineering</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-50 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Hi, I&apos;m Akash Gautam
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-zinc-200 sm:text-xl text-balance">
              Full Stack Developer | Building Scalable Web Experiences
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              I engineer fast, reliable full-stack applications and AI-powered systems — from
              real-time Socket.IO ride and delivery platforms to stateful LangGraph multi-agent
              workspaces designed for clarity and scale.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download="Akash_Gautam_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/90 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-500 hover:bg-zinc-800"
              >
                <Download className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 pt-6 border-t border-zinc-800/80">
              <a
                href="https://github.com/AkashGautam-27"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/akash-gautam-18933a3a3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href="mailto:pyarabaccha2031@gmail.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>sde.akash27@gmail.com</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Developer Architecture Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#111114] shadow-2xl shadow-black/50">
              {/* Terminal File Tabs */}
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800 bg-[#141418] px-3 py-2.5">
                <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Architecture Code Snippets">
                  {TERMINAL_TABS.map((tab) => {
                    const selected = tab.id === activeTabId;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`rounded-md px-2.5 py-1.5 font-mono text-xs whitespace-nowrap shrink-0 transition-colors ${selected
                          ? 'bg-zinc-800 text-zinc-100'
                          : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                          }`}
                      >
                        {tab.filename}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowTrace((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-blue-600/15 px-2.5 py-1 text-xs font-medium text-blue-400 whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600/25"
                >
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>{showTrace ? 'Hide Trace' : 'Run Trace'}</span>
                </button>
              </div>

              {/* Code View */}
              <div className="flex-1 overflow-x-auto px-4 py-4 font-mono text-xs leading-6 text-zinc-300 sm:text-[13px]">
                {activeTab.code.map((line, index) => (
                  <div key={`${activeTab.id}-${index}`} className="flex gap-4">
                    <span className="w-5 select-none text-right text-zinc-600 tabular-nums">
                      {index + 1}
                    </span>
                    <span className="whitespace-pre text-zinc-200">{line || ' '}</span>
                  </div>
                ))}
              </div>

              {/* Interactive Execution Trace */}
              {showTrace && (
                <div className="border-t border-zinc-800/90 bg-[#0D0D10] px-4 py-3 font-mono text-xs">
                  <p className="mb-1.5 text-[11px] font-medium text-zinc-500">
                    Execution Trace
                  </p>
                  <div className="space-y-1">
                    {activeTab.traceOutput.map((entry) => (
                      <p key={entry} className="text-blue-300/90">
                        {entry}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
