export interface JourneyEntry {
  period: string;
  role: string;
  context: string;
  description: string;
  outcomes: string[];
}

export interface AchievementItem {
  category: string;
  metric: string;
  title: string;
  detail: string;
}

export const PROFILE_STATS = [
  { label: 'Projects Built', value: '7+' },
  { label: 'Technologies Explored', value: '20+' },
  { label: 'Problems Solved', value: '150+' },
  { label: 'Coding Experience', value: '2+ Years' },
];

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    period: '2025 — Present',
    role: 'AI Systems & Multi-Agent Engineering',
    context: 'LangGraph · LangChain · LLM Orchestration',
    description:
      'Focused on building stateful multi-agent AI applications such as IgrisAI, combining fast inference providers with deterministic routing graphs and retrieval-augmented generation.',
    outcomes: [
      'Designed supervisor-worker agent graphs for coding, web search, and general reasoning.',
      'Implemented streaming tool outputs and context-grounded RAG workflows.',
    ],
  },
  {
    period: '2024 — 2025',
    role: 'Full-Stack Real-Time Platform Development',
    context: 'Next.js · Node.js · Socket.IO · MongoDB',
    description:
      'Architected end-to-end multi-role web platforms including RAAHI and Snapcart, handling real-time location telemetry, state synchronization, and role-segregated dashboards.',
    outcomes: [
      'Delivered User, Partner, and Admin portals sharing live WebSocket event rooms.',
      'Optimized geospatial map rendering and Redux state flows for responsive mobile use.',
    ],
  },
  {
    period: '2024 — 2025',
    role: 'Backend Engineering & Enterprise Foundations',
    context: 'Java · Spring Boot · MySQL · Redis · Docker',
    description:
      'Expanded backend engineering depth across relational schema design, REST API architecture, caching strategies with Redis, and containerized deployments with Docker.',
    outcomes: [
      'Built clean RESTful services in both Node.js/Express and Java/Spring Boot.',
      'Applied Redis caching patterns to reduce repetitive database query overhead.',
    ],
  },
  {
    period: '2024 — 2025',
    role: 'Computer Science Foundations & DSA Mastery',
    context: 'B.Tech Computer Science · Algorithms & Core Web',
    description:
      'Established strong software engineering fundamentals through university coursework, core web standards, and daily algorithmic problem solving.',
    outcomes: [
      'Mastered trees, graphs, dynamic programming, and sliding-window patterns in Java.',
      'Built initial full-stack CRUD and analytics apps including Expense Tracker.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    category: 'Competitive Coding',
    metric: '450+',
    title: 'LeetCode Problems Solved',
    detail:
      'Consistent problem solving across Arrays, Trees, Graphs, Dynamic Programming, and Greedy algorithms using Java.',
  },
  {
    category: 'Consistency',
    metric: '100+ Days',
    title: 'Active Coding Streak',
    detail:
      'Maintained disciplined daily algorithmic practice and GitHub commit cadence across full-stack builds.',
  },
  {
    category: 'System Builds',
    metric: '3 Multi-Role',
    title: 'Production-Grade Platforms',
    detail:
      'Architected RAAHI, Snapcart, and IgrisAI from schema design and WebSocket infrastructure through responsive UI.',
  },
  {
    category: 'Certifications',
    metric: 'Verified',
    title: 'Full-Stack & Generative AI',
    detail:
      'Completed structured coursework in Modern Full-Stack Web Engineering, Java Backend Systems, and LLM Agent Workflows.',
  },
];

export const LEETCODE_BREAKDOWN = [
  { tier: 'Easy', count: 165, share: '37%' },
  { tier: 'Medium', count: 230, share: '51%' },
  { tier: 'Hard', count: 55, share: '12%' },
];
