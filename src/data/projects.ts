export type ProjectCategory = 'All' | 'Full-Stack' | 'AI Systems';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  architectureSummary: string;
  highlights: string[];
  techStack: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoMetrics: {
    label: string;
    value: string;
  }[];
  interactiveNodes: {
    step: string;
    detail: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'raahi',
    title: 'RAAHI — Ride Booking Platform',
    subtitle: 'Multi-Role Real-Time Mobility Network',
    category: 'Full-Stack',
    description:
      'Full-stack ride booking application engineered with live GPS ride tracking, dynamic fare estimation, and dedicated User, Partner, and Admin dashboards.',
    architectureSummary:
      'Built on Next.js App Router and MongoDB with stateful Socket.IO rooms synchronizing rider pickup requests, driver telemetry coordinates, and admin fleet oversight in sub-100ms intervals.',
    highlights: [
      'Real-time bidirectional ride state machine (Requested, Accepted, En Route, Completed) via Socket.IO.',
      'Interactive geospatial route mapping, distance calculation, and live driver pin interpolation using Leaflet.',
      'Role-based access control separating Rider booking flows, Partner earnings/dispatch, and Admin fleet moderation.',
    ],
    techStack: ['Next.js', 'MongoDB', 'Socket.IO', 'Leaflet'],
    image: '/src/assets/images/project_raahi_ride_1795344375714.jpg',
    imageAlt: 'RAAHI real-time ride booking map and route tracking interface preview',
    githubUrl: 'https://github.com/AkashGautam-27/Raahi',
    liveDemoMetrics: [
      { label: 'Dashboards', value: '3 Roles' },
      { label: 'Sync Layer', value: 'Socket.IO' },
      { label: 'Mapping', value: 'Leaflet Geo' },
    ],
    interactiveNodes: [
      { step: '01. Rider Dispatch', detail: 'Pickup & drop-off geocoded; fare estimated via haversine distance.' },
      { step: '02. Driver Broadcast', detail: 'Nearby active partners receive room-scoped ride request events.' },
      { step: '03. Live Telemetry', detail: 'GPS coordinates stream continuously to rider map & admin monitor.' },
    ],
  },
  {
    id: 'igris-ai',
    title: 'IgrisAI — Multi-Agent AI Chat Workspace',
    subtitle: 'Stateful Agent Orchestration & RAG',
    category: 'AI Systems',
    description:
      'Multi-agent AI workflow workspace coordinating specialized coding, general conversation, and live web search agents with streaming reasoning outputs.',
    architectureSummary:
      'Designed around a directed LangGraph state machine that classifies user intent, routes tasks to specialized worker nodes powered by Groq and Google Generative AI, and synthesizes verified responses.',
    highlights: [
      'Supervisor router graph orchestrating specialized Coding, General Chat, and Web Search agents.',
      'Low-latency token streaming combining Groq inference speed with Google Generative AI reasoning depth.',
      'Modular RAG retrieval pipeline for grounded context injection and source-backed citations.',
    ],
    techStack: ['LangChain', 'LangGraph', 'Groq', 'Google Generative AI'],
    image: '/src/assets/images/project_igris_ai_1795344375073.jpg',
    imageAlt: 'IgrisAI multi-agent workflow node graph and reasoning workspace preview',
    githubUrl: 'https://github.com/akashgautam/igris-ai-workspace',
    liveDemoMetrics: [
      { label: 'Orchestrator', value: 'LangGraph' },
      { label: 'Agents', value: '3 Specialized' },
      { label: 'Inference', value: 'Groq + Gemini' },
    ],
    interactiveNodes: [
      { step: '01. Intent Router', detail: 'Supervisor node classifies prompt into Code, Web Search, or General.' },
      { step: '02. Tool Execution', detail: 'Worker agent invokes search retriever or syntax-aware code synthesizer.' },
      { step: '03. Stream Output', detail: 'Synthesized markdown and structured citations stream to workspace.' },
    ],
  },
  {
    id: 'snapcart',
    title: 'Snapcart — Grocery Delivery Platform',
    subtitle: 'Hyperlocal Commerce & Live Fulfillment',
    category: 'Full-Stack',
    description:
      'End-to-end grocery ordering and delivery management platform featuring real-time order tracking, synchronized cart state, and admin and delivery partner consoles.',
    architectureSummary:
      'Combines Next.js SSR storefronts with predictable Redux Toolkit cart/session stores, MongoDB order persistence, and Socket.IO fulfillment notifications across customer and courier clients.',
    highlights: [
      'Real-time order lifecycle tracking from warehouse picking through doorstep delivery confirmation.',
      'Optimistic cart management and inventory synchronization powered by Redux Toolkit.',
      'Dedicated Admin catalog management and Delivery Partner route-assignment dashboards.',
    ],
    techStack: ['Next.js', 'MongoDB', 'Redux Toolkit', 'Socket.IO'],
    image: '/src/assets/images/project_snapcart_delivery_1795344375796.jpg',
    imageAlt: 'Snapcart grocery ordering and live delivery fulfillment dashboard preview',
    githubUrl: 'https://github.com/AkashGautam-27/Snapcart',
    liveDemoMetrics: [
      { label: 'State Store', value: 'Redux Toolkit' },
      { label: 'Live Updates', value: 'Socket.IO' },
      { label: 'Database', value: 'MongoDB' },
    ],
    interactiveNodes: [
      { step: '01. Cart Checkout', detail: 'Redux store validates stock availability and commits order to MongoDB.' },
      { step: '02. Hub Fulfillment', detail: 'Admin dashboard assigns available delivery partner to packed order.' },
      { step: '03. Doorstep Tracking', detail: 'Customer receives instant Socket.IO milestone and ETA updates.' },
    ],
  },

];
