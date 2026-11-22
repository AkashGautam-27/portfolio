export type SkillCategoryId = 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'AI';

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  summary: string;
  skills: {
    name: string;
    focus: string;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'Frontend',
    title: 'Frontend Architecture',
    summary: 'Accessible, responsive, and high-performance user interfaces.',
    skills: [
      { name: 'HTML', focus: 'Semantic markup & accessibility' },
      { name: 'CSS', focus: 'Modern grid, flexbox & motion' },
      { name: 'JavaScript', focus: 'ES2024+, async patterns & DOM' },
      { name: 'TypeScript', focus: 'Strict typing & domain modeling' },
      { name: 'React.js', focus: 'Hooks, state & modular UI' },
      { name: 'Next.js', focus: 'App Router, SSR & API routes' },
      { name: 'Tailwind CSS', focus: 'Design systems & responsive utility' },
    ],
  },
  {
    id: 'Backend',
    title: 'Backend & Systems',
    summary: 'Scalable APIs, real-time messaging, and clean service layers.',
    skills: [
      { name: 'Node.js', focus: 'Event-driven server runtime' },
      { name: 'Express.js', focus: 'Middleware, auth & routing' },
      { name: 'Java', focus: 'OOP, concurrency & DSA' },
      { name: 'Spring Boot', focus: 'Enterprise REST microservices' },
      { name: 'REST APIs', focus: 'Contract design, validation & JWT' },
    ],
  },
  {
    id: 'Database',
    title: 'Data & Caching',
    summary: 'Reliable persistence, indexing, and low-latency caching layers.',
    skills: [
      { name: 'MongoDB', focus: 'Document schemas & aggregations' },
      { name: 'MySQL', focus: 'Relational modeling & SQL joins' },
      { name: 'Redis', focus: 'In-memory caching & pub/sub' },
    ],
  },
  {
    id: 'AI',
    title: 'AI & Agent Workflows',
    summary: 'Multi-agent orchestration, grounded retrieval, and LLM integration.',
    skills: [
      { name: 'LangChain', focus: 'Chains, tools & structured output' },
      { name: 'LangGraph', focus: 'Stateful multi-agent graphs' },
      { name: 'LLM APIs', focus: 'Gemini, Groq & streaming inference' },
      { name: 'RAG', focus: 'Vector retrieval & grounded QA' },
    ],
  },
  {
    id: 'Tools',
    title: 'Developer Tooling',
    summary: 'Version control, containerization, and API verification.',
    skills: [
      { name: 'Git', focus: 'Branching, rebasing & history' },
      { name: 'GitHub', focus: 'CI workflows & code reviews' },
      { name: 'Docker', focus: 'Containerized local & prod builds' },
      { name: 'Postman', focus: 'Endpoint testing & collections' },
      { name: 'VS Code', focus: 'Debugging & TypeScript tooling' },
    ],
  },
];
