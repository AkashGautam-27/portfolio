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
  liveUrl?: string;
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
    title: 'RAAHI — Smart Mobility & Logistics Platform',
    subtitle: 'On-Demand Rides, Commercial Fleet & Video KYC',
    category: 'Full-Stack',
    description:
      'Full-stack on-demand mobility platform engineered for passenger rides (bikes, autos, cabs) and commercial logistics (cargo loaders, trucks) with live GPS vehicle tracking, dual-OTP trip verification, and automated partner onboarding.',
    architectureSummary:
      'Built on Next.js 16 (App Router), React 19, and Tailwind CSS v4 with MongoDB Atlas ($nearSphere geospatial indexing) and a dedicated Node.js/Socket.IO microservice. Integrates turn-by-turn OSRM routing, Razorpay online payments, Google Gemini AI in-ride chat reply suggestions, and live 1-on-1 ZegoCloud Video KYC for partner onboarding.',
    highlights: [
      'Multi-tier vehicle network supporting daily commuter rides (bikes, autos, cars) and heavy freight logistics (mini trucks, loaders).',
      'Geospatial driver matching via MongoDB $nearSphere paired with OSRM turn-by-turn routing, road geometry, and ETA calculation.',
      'Real-time bidirectional WebSocket room telemetry streaming live driver GPS coordinates to passenger and admin views.',
      'Dual-OTP verification workflow (Pickup OTP to start trip, Drop OTP to complete) with automated Razorpay & Cash checkout.',
      'In-ride passenger-driver messaging powered by Google Gemini AI for contextual reply suggestions and unread badges.',
      '4-step Partner Onboarding pipeline with Cloudinary document KYC and real-time ZegoCloud 1-on-1 Video KYC verification.',
    ],
    techStack: ['Next.js 16', 'TypeScript', 'MongoDB Atlas', 'Socket.IO', 'Leaflet / OSRM', 'Google Gemini AI', 'Razorpay', 'ZegoCloud'],
    image: '/src/assets/images/raahi.jpg',
    imageAlt: 'RAAHI real-time ride booking map, route tracking, and mobility dashboard interface preview',
    githubUrl: 'https://github.com/AkashGautam-27/Raahi',
    liveUrl: 'https://ride-in-raahi.vercel.app/',
    liveDemoMetrics: [
      { label: 'Fleet Options', value: 'Rides & Logistics' },
      { label: 'Routing Engine', value: 'OSRM + Leaflet' },
      { label: 'Verification', value: 'Dual OTP & Video KYC' },
    ],
    interactiveNodes: [
      { step: '01. Geospatial Discovery', detail: 'Pickup & drop mapped; MongoDB $nearSphere pairs nearest drivers with OSRM fare & ETA calculation.' },
      { step: '02. Dual-OTP Ride Sync', detail: 'Pickup OTP initiates trip; driver GPS coordinates broadcast via Socket.IO room with live polylines.' },
      { step: '03. Gemini AI & Video KYC', detail: 'In-ride chat with Gemini AI quick replies; ZegoCloud 1-on-1 video call verifies partner KYC.' },
    ],
  },
  {
    id: 'snapcart',
    title: 'SnapCart — Hyperlocal Grocery & Delivery Platform',
    subtitle: 'Hyperlocal Commerce, Live GPS & Order Dispatch',
    category: 'Full-Stack',
    description:
      'Full-stack real-time hyperlocal grocery delivery ecosystem connecting Customers, Store Administrators, and Delivery Partners with 10 km radius geospatial dispatch, live courier tracking, in-app chat, and secure email OTP handover.',
    architectureSummary:
      'Powered by Next.js 16 (App Router), React 19, and Tailwind CSS v4, backed by MongoDB 2dsphere indexing and a standalone Socket.IO WebSocket microservice. Integrates persistent Redux Toolkit cart state, Leaflet interactive map checkout, Recharts sales analytics, Cloudinary media management, and Nodemailer email delivery verification.',
    highlights: [
      'Hyperlocal 10 km proximity order dispatch leveraging MongoDB $near 2dsphere geospatial indexing for instant courier assignment.',
      'Real-time courier GPS tracking via continuous GeoUpdater telemetry streaming over Socket.IO rooms to customer live maps.',
      'Multi-role architecture with dedicated portals: User ordering & chat, Courier fulfillment, and Admin analytics & catalog.',
      'Secure delivery closure powered by Nodemailer 4-digit email OTP verification required by the courier to confirm physical handover.',
      'Store Admin dashboard with Recharts revenue visualizations, order pipeline controls, and Cloudinary-backed product management.',
      'Persistent client shopping cart state and optimistic stock updates powered by Redux Toolkit.',
    ],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'MongoDB (2dsphere)', 'Socket.IO', 'Redux Toolkit', 'Leaflet'],
    image: '/src/assets/images/snapcart.jpg',
    imageAlt: 'SnapCart grocery ordering, live delivery map tracking, and admin dashboard preview',
    githubUrl: 'https://github.com/AkashGautam-27/Snapcart',
    liveUrl: 'https://snapcart-orcin.vercel.app/',
    liveDemoMetrics: [
      { label: 'Dispatch Radius', value: '10 km Geospatial' },
      { label: 'Sync & Comms', value: 'Socket.IO Rooms' },
      { label: 'Verification', value: 'Nodemailer Email OTP' },
    ],
    interactiveNodes: [
      { step: '01. Leaflet Checkout', detail: 'Customer drops pin on map; Redux cart validates items and commits order to MongoDB.' },
      { step: '02. 10km Proximity Dispatch', detail: 'Admin dispatches order; MongoDB $near 2dsphere indexes broadcast assignment to nearby couriers.' },
      { step: '03. Live Telemetry & OTP', detail: 'Courier GPS streams live on map; customer receives 4-digit email OTP required for final delivery.' },
    ],
  },
  {
    id: 'smart-spend',
    title: 'SmartSpend — AI Personal Finance & Wealth Platform',
    subtitle: 'Gemini OCR Scanner, Voice NLP & Financial Coaching',
    category: 'AI Systems',
    description:
      'Full-stack AI-driven personal finance platform featuring receipt OCR scanning via Gemini 3.5 Flash, natural language voice-assistant transaction entry, interactive Recharts cash flow analytics, and automated financial advisory.',
    architectureSummary:
      'Engineered with a React/Vite/TypeScript client and a robust Node.js/Express MVC backend connected to MongoDB. Implements Gemini 3.5 Flash for multimodal receipt extraction and voice command parsing, JWT auth with HttpOnly refresh cookies, automated Nodemailer OTP verification, and PDF/Excel report export.',
    highlights: [
      'Multimodal Gemini 3.5 Flash receipt OCR scanner extracting vendor, date, line items, and categories from uploaded photos.',
      'Natural language voice assistant parsing spoken input (e.g., "spent $25 on groceries") into structured ledger entries.',
      'Contextual AI Wealth Coach providing real-time financial advice based on user spending habits, savings, and monthly budgets.',
      'Interactive financial intelligence with Recharts cash flow analytics, category breakdowns, and PDF/Excel export utilities.',
      'Enterprise authentication with access tokens and HttpOnly secure cookie refresh rotation paired with 6-digit email OTP.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js / Express', 'MongoDB', 'Gemini 3.5 Flash', 'Tailwind CSS', 'Recharts', 'Nodemailer'],
    image: '/smart-spend.png',
    imageAlt: 'SmartSpend AI personal finance tracker, receipt scanner, and dashboard preview',
    githubUrl: 'https://github.com/AkashGautam-27/Smart-Spend',
    liveUrl: 'https://smart-spend-way.vercel.app/',
    liveDemoMetrics: [
      { label: 'AI Engine', value: 'Gemini 3.5 Flash' },
      { label: 'Input Channels', value: 'Voice + OCR + Web' },
      { label: 'Data Export', value: 'PDF & Excel' },
    ],
    interactiveNodes: [
      { step: '01. Multimodal Ingestion', detail: 'Receipt photo uploaded or voice prompt captured; Gemini 3.5 Flash extracts vendor, amount, & category.' },
      { step: '02. Ledger & Budget Sync', detail: 'Transaction commits to MongoDB; category budget thresholds update with dynamic alert status.' },
      { step: '03. AI Wealth Advisory', detail: 'Contextual AI Coach analyzes cash flow trends to deliver personalized financial optimization tips.' },
    ],
  },

];
