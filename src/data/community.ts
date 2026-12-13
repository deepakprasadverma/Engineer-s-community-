export interface LeaderboardUser {
  rank: number;
  name: string;
  username: string;
  college: string;
  level: number;
  xp: number;
  coins: number;
  projectsCount: number;
  discussionsCount: number;
  role: string;
  skills: string[];
  avatarBg: string;
  avatarText: string;
  bio: string;
  isBrand?: boolean;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full Time" | "Part Time" | "Contract" | "Internship" | "REMOTE";
  salary: string;
  posted: string;
  skills: string[];
  monogram: string;
  isHelloEngineers?: boolean;
  description: string;
  applicants: number;
}

export interface Ambassador {
  rank: number;
  name: string;
  username: string;
  college: string;
  points: number;
  avatarBg: string;
  avatarText: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  author: string;
  authorUsername: string;
  college: string;
  tags: string[];
  lookingForTeam: boolean;
  stars: number;
  comments: number;
  category: string;
  repoUrl: string;
  liveUrl: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  organizer: string;
  status: "Live Now" | "Upcoming" | "Past";
  mode: "Online" | "In-Person" | "Hybrid";
  prizePool: string;
  dateRange: string;
  location: string;
  participants: number;
  tags: string[];
  description: string;
}

export interface DiscussionItem {
  id: string;
  title: string;
  body: string;
  author: string;
  authorUsername: string;
  college: string;
  category: "Questions" | "Resources" | "Showcase" | "Interview";
  tags: string[];
  votes: number;
  replies: number;
  createdAt: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
  category: string;
  publishedAt: string;
  featured?: boolean;
}

export const LEADERBOARD_USERS: LeaderboardUser[] = [
  {
    rank: 1,
    name: "Priyanshu",
    username: "priyanshu",
    college: "JSS Academy of Technical Education",
    level: 6,
    xp: 4559,
    coins: 920,
    projectsCount: 6,
    discussionsCount: 28,
    role: "Full Stack Engineer & Campus Lead",
    skills: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    avatarBg: "from-amber-400 to-orange-500",
    avatarText: "P",
    bio: "Building developer tools, scalable web apps, and helping students ship real-world software at JSSATEN.",
  },
  {
    rank: 2,
    name: "Hello",
    username: "hello_engineers_1e77ee05",
    college: "JSS Academy of Technical Education",
    level: 5,
    xp: 2956,
    coins: 640,
    projectsCount: 4,
    discussionsCount: 19,
    role: "Community Builder",
    skills: ["React", "Tailwind CSS", "Python", "System Design"],
    avatarBg: "from-slate-800 to-slate-950",
    avatarText: "HE",
    isBrand: true,
    bio: "Official HelloEngineers community contributor account sharing curated opportunities and project challenges.",
  },
  {
    rank: 3,
    name: "Dheeraj",
    username: "dheerajydv055",
    college: "Galgotias University",
    level: 5,
    xp: 2226,
    coins: 510,
    projectsCount: 5,
    discussionsCount: 14,
    role: "Backend & Cloud Developer",
    skills: ["Go", "Docker", "Kubernetes", "Redis", "AWS"],
    avatarBg: "from-orange-500 to-rose-500",
    avatarText: "D",
    bio: "Obsessed with distributed systems, microservices, and winning weekend hackathons.",
  },
  {
    rank: 4,
    name: "Rudrakshi",
    username: "rudrakshi",
    college: "LNM Institute of Information Technology (LNMIIT)",
    level: 5,
    xp: 2220,
    coins: 495,
    projectsCount: 4,
    discussionsCount: 22,
    role: "AI/ML & Frontend Engineer",
    skills: ["PyTorch", "React", "TypeScript", "LangChain", "FastAPI"],
    avatarBg: "from-violet-500 to-purple-600",
    avatarText: "R",
    bio: "Exploring multimodal AI workflows and clean, accessible interfaces at LNMIIT.",
  },
  {
    rank: 5,
    name: "Isha",
    username: "isha",
    college: "Chhatrapati Shahu Ji Maharaj University",
    level: 4,
    xp: 1573,
    coins: 430,
    projectsCount: 3,
    discussionsCount: 31,
    role: "Top Campus Ambassador & UI Engineer",
    skills: ["React", "Next.js", "Figma", "JavaScript", "Git"],
    avatarBg: "from-emerald-500 to-teal-600",
    avatarText: "I",
    bio: "Leading campus tech chapters and mentoring first-year engineering students across Kanpur.",
  },
  {
    rank: 6,
    name: "Arpita",
    username: "arpitasingh",
    college: "Sharda University",
    level: 4,
    xp: 1104,
    coins: 310,
    projectsCount: 3,
    discussionsCount: 16,
    role: "Software Engineer Intern",
    skills: ["Java", "Spring Boot", "React", "SQL", "DSA"],
    avatarBg: "from-pink-500 to-rose-600",
    avatarText: "A",
    bio: "Solving DSA daily and building full-stack student productivity apps.",
  },
  {
    rank: 7,
    name: "Abhiraj",
    username: "abhiraj2508",
    college: "Galgotias University",
    level: 3,
    xp: 984,
    coins: 260,
    projectsCount: 2,
    discussionsCount: 11,
    role: "Full Stack Developer",
    skills: ["MERN", "TypeScript", "Prisma", "Tailwind CSS"],
    avatarBg: "from-sky-500 to-blue-600",
    avatarText: "A",
    bio: "Open-source contributor and hackathon builder.",
  },
  {
    rank: 8,
    name: "VIVEK",
    username: "vivekvns",
    college: "Banaras Hindu University",
    level: 3,
    xp: 584,
    coins: 190,
    projectsCount: 2,
    discussionsCount: 9,
    role: "Competitive Programmer",
    skills: ["C++", "Algorithms", "Python", "Linux"],
    avatarBg: "from-indigo-500 to-blue-700",
    avatarText: "V",
    bio: "Competitive programmer at BHU exploring backend engineering.",
  },
  {
    rank: 9,
    name: "Riya",
    username: "riya_yadav_48eb5e4f",
    college: "Institute of engineering and technology Khandari Agra",
    level: 2,
    xp: 340,
    coins: 120,
    projectsCount: 1,
    discussionsCount: 7,
    role: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    avatarBg: "from-cyan-500 to-teal-600",
    avatarText: "R",
    bio: "Learning modern React patterns and building portfolio projects.",
  },
  {
    rank: 10,
    name: "Saurabh",
    username: "saurabh628",
    college: "Ashoka Institute of technology",
    level: 2,
    xp: 297,
    coins: 95,
    projectsCount: 1,
    discussionsCount: 6,
    role: "Backend Learner",
    skills: ["Node.js", "Express", "MongoDB", "JavaScript"],
    avatarBg: "from-zinc-700 to-zinc-900",
    avatarText: "S",
    bio: "Building REST APIs and preparing for software engineering internships.",
  },
];

export const LATEST_OPPORTUNITIES: JobOpportunity[] = [
  {
    id: "seo-executive-growthx",
    title: "SEO Executive",
    company: "Growthx Business Solutions Private Limited",
    location: "Noida",
    type: "Full Time",
    salary: "₹3.5L – ₹5.5L / yr",
    posted: "2 days ago",
    skills: ["Technical SEO", "Analytics", "Content Strategy", "Core Web Vitals"],
    monogram: "G",
    description:
      "Own organic search growth, technical site audits, keyword strategy, and Core Web Vitals optimization for high-traffic digital products.",
    applicants: 11,
  },
  {
    id: "data-engineer-metrix",
    title: "Data Engineer",
    company: "Metrix IT",
    location: "Noida Sec 63 A-129",
    type: "Full Time",
    salary: "₹6L – ₹10L / yr",
    posted: "3 days ago",
    skills: ["Python", "SQL", "Apache Spark", "ETL Pipelines", "AWS"],
    monogram: "M",
    description:
      "Design resilient batch and streaming ETL pipelines, optimize warehouse schemas, and collaborate with analytics teams.",
    applicants: 9,
  },
  {
    id: "internship-hello-engineers",
    title: "Internship Program",
    company: "Hello Engineers",
    location: "Noida",
    type: "REMOTE",
    salary: "₹12,000 – ₹18,000 / mo",
    posted: "1 day ago",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    monogram: "HE",
    isHelloEngineers: true,
    description:
      "Work directly with the core HelloEngineers product team to ship community features, AI roadmaps, and developer tools.",
    applicants: 14,
  },
  {
    id: "technical-recruiter-metrix",
    title: "Technical Recruiter",
    company: "Metrix IT",
    location: "Noida Sec 62",
    type: "Full Time",
    salary: "₹4L – ₹6.5L / yr",
    posted: "4 days ago",
    skills: ["Tech Hiring", "Candidate Sourcing", "ATS", "Stakeholder Management"],
    monogram: "M",
    description:
      "Partner with engineering leads to source, screen, and close software, data, and cloud engineering talent across India.",
    applicants: 6,
  },
  {
    id: "backend-engineer-metrix",
    title: "Backend Engineer",
    company: "Metrix IT",
    location: "Noida",
    type: "Full Time",
    salary: "₹7L – ₹12L / yr",
    posted: "5 days ago",
    skills: ["Node.js", "PostgreSQL", "Redis", "Docker", "REST / GraphQL"],
    monogram: "M",
    description:
      "Architect low-latency APIs, write clean database migrations, and maintain high-availability backend services.",
    applicants: 18,
  },
  {
    id: "frontend-intern-stackcraft",
    title: "Frontend Engineering Intern",
    company: "StackCraft Labs",
    location: "Bengaluru · Remote",
    type: "Internship",
    salary: "₹15,000 / mo",
    posted: "6 days ago",
    skills: ["React", "TypeScript", "Tailwind CSS", "Git"],
    monogram: "S",
    description:
      "Build responsive UI components, implement interactive dashboards, and learn production frontend engineering practices.",
    applicants: 22,
  },
  {
    id: "devops-associate-cloudpulse",
    title: "Cloud & DevOps Associate",
    company: "CloudPulse India",
    location: "Pune · Hybrid",
    type: "Part Time",
    salary: "₹35,000 / mo",
    posted: "1 week ago",
    skills: ["Linux", "Docker", "GitHub Actions", "Terraform"],
    monogram: "C",
    description:
      "Automate CI/CD workflows, monitor staging clusters, and improve deployment reliability for SaaS teams.",
    applicants: 7,
  },
  {
    id: "ai-engineer-contract-neuralgrid",
    title: "Applied AI Developer",
    company: "NeuralGrid Systems",
    location: "Remote",
    type: "Contract",
    salary: "₹50,000 / mo",
    posted: "1 week ago",
    skills: ["Python", "FastAPI", "RAG", "Vector DBs"],
    monogram: "N",
    description:
      "Build evaluation harnesses and production retrieval pipelines for developer documentation assistants.",
    applicants: 12,
  },
];

export const CAMPUS_AMBASSADORS: Ambassador[] = [
  {
    rank: 1,
    name: "Isha",
    username: "isha",
    college: "Chhatrapati Shahu Ji Maharaj University",
    points: 531,
    avatarBg: "from-emerald-500 to-teal-600",
    avatarText: "I",
  },
  {
    rank: 2,
    name: "Priyanshu Mishra",
    username: "priyanshu",
    college: "JSS Academy of Technical Education",
    points: 125,
    avatarBg: "from-amber-400 to-orange-500",
    avatarText: "PM",
  },
];

export const COMMUNITY_STATS = [
  { value: "484+", label: "Engineers" },
  { value: "2+", label: "Projects" },
  { value: "8+", label: "Jobs Posted" },
  { value: "3+", label: "Teams" },
  { value: "14+", label: "Team Members" },
  { value: "40+", label: "Applications" },
  { value: "6+", label: "Shortlisted" },
  { value: "8+", label: "Hired" },
  { value: "4+", label: "Recruiters" },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "campus-sync",
    title: "CampusSync — Student Hackathon & Team Matcher",
    tagline:
      "Smart skill-based teammate discovery and project workspace for Indian engineering campuses.",
    author: "Priyanshu",
    authorUsername: "priyanshu",
    college: "JSS Academy of Technical Education",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    lookingForTeam: true,
    stars: 48,
    comments: 12,
    category: "Developer Tools",
    repoUrl: "https://github.com",
    liveUrl: "https://helloengineers.in",
  },
  {
    id: "dsa-visualizer-ai",
    title: "AlgoLens — Interactive Graph & DP Visualizer",
    tagline:
      "Step-by-step execution traces for Dijkstra, A*, and classic dynamic programming problems with AI hints.",
    author: "Rudrakshi",
    authorUsername: "rudrakshi",
    college: "LNM Institute of Information Technology (LNMIIT)",
    tags: ["React", "TypeScript", "Python", "FastAPI"],
    lookingForTeam: true,
    stars: 37,
    comments: 9,
    category: "EdTech / AI",
    repoUrl: "https://github.com",
    liveUrl: "https://helloengineers.in",
  },
  {
    id: "cloud-cost-guard",
    title: "KubeGuard — Lightweight Pod Metrics CLI",
    tagline:
      "Zero-dependency terminal dashboard for inspecting cluster CPU spikes and memory leaks in real time.",
    author: "Dheeraj",
    authorUsername: "dheerajydv055",
    college: "Galgotias University",
    tags: ["Go", "Docker", "Kubernetes"],
    lookingForTeam: false,
    stars: 29,
    comments: 5,
    category: "DevOps",
    repoUrl: "https://github.com",
    liveUrl: "https://helloengineers.in",
  },
  {
    id: "resume-lint",
    title: "ResumeLint — ATS Checker for Freshers",
    tagline:
      "Instant bullet-point impact scoring and tech-stack keyword gap analysis tailored for Indian tech hiring.",
    author: "Isha",
    authorUsername: "isha",
    college: "Chhatrapati Shahu Ji Maharaj University",
    tags: ["Next.js", "React", "Node.js", "AI"],
    lookingForTeam: true,
    stars: 41,
    comments: 15,
    category: "Career Tools",
    repoUrl: "https://github.com",
    liveUrl: "https://helloengineers.in",
  },
];

export const HACKATHONS_LIST: HackathonItem[] = [
  {
    id: "bharat-build-2026",
    title: "BharatBuild AI & Web Hackathon 2026",
    organizer: "HelloEngineers Community",
    status: "Live Now",
    mode: "Online",
    prizePool: "₹1,50,000",
    dateRange: "Dec 12 – Dec 20, 2026",
    location: "Pan-India (Online)",
    participants: 340,
    tags: ["AI Agents", "Next.js", "Open Track"],
    description:
      "48-hour build sprint for Indian engineering students to ship developer tools, campus apps, or AI workflows.",
  },
  {
    id: "ncr-hack-sprint",
    title: "NCR Campus CodeSprint",
    organizer: "JSSATEN & Galgotias Tech Guild",
    status: "Upcoming",
    mode: "In-Person",
    prizePool: "₹75,000",
    dateRange: "Jan 18 – Jan 19, 2027",
    location: "Noida, Sector 62",
    participants: 185,
    tags: ["FinTech", "Cloud", "Systems"],
    description:
      "On-campus overnight hackathon bringing together teams across Delhi-NCR with mentorship from industry engineers.",
  },
  {
    id: "open-infra-jam",
    title: "OpenInfra & DevTools Jam",
    organizer: "CloudPulse India",
    status: "Upcoming",
    mode: "Hybrid",
    prizePool: "₹1,00,000",
    dateRange: "Feb 06 – Feb 08, 2027",
    location: "Bengaluru + Online",
    participants: 210,
    tags: ["Kubernetes", "Go", "Observability"],
    description:
      "Build reliable developer tooling, CI/CD extensions, or observability integrations.",
  },
  {
    id: "monsoon-hack-2026",
    title: "HelloEngineers Monsoon Hack",
    organizer: "HelloEngineers",
    status: "Past",
    mode: "Online",
    prizePool: "₹50,000",
    dateRange: "Sep 14 – Sep 16, 2026",
    location: "Online",
    participants: 412,
    tags: ["React", "Full Stack", "EdTech"],
    description:
      "Flagship student build weekend featuring 60+ shipped prototypes and direct recruiter fast-tracks.",
  },
];

export const DISCUSSIONS_LIST: DiscussionItem[] = [
  {
    id: "dsa-vs-dev-3rd-year",
    title: "How should a 3rd-year B.Tech student balance DSA and full-stack projects?",
    body: "With placements approaching in 8 months, I'm confused between grinding LeetCode mediums every day vs shipping 2 solid production projects with Docker + CI/CD.",
    author: "Abhiraj",
    authorUsername: "abhiraj2508",
    college: "Galgotias University",
    category: "Questions",
    tags: ["DSA", "Placements", "Career"],
    votes: 42,
    replies: 18,
    createdAt: "3 hours ago",
  },
  {
    id: "system-design-notes",
    title: "Curated System Design checklist for fresher & SDE-1 interviews (2026)",
    body: "Compiled notes on consistent hashing, rate limiting, Redis caching patterns, and SQL indexing from 6 real interview rounds.",
    author: "Priyanshu",
    authorUsername: "priyanshu",
    college: "JSS Academy of Technical Education",
    category: "Resources",
    tags: ["SystemDesign", "Backend", "Interview"],
    votes: 67,
    replies: 24,
    createdAt: "1 day ago",
  },
  {
    id: "nextjs-app-router-showcase",
    title: "Shipped our open-source Campus Event Portal with Next.js & PostgreSQL!",
    body: "Would love feedback on our architecture, Lighthouse performance, and how we handled QR attendance verification.",
    author: "Rudrakshi",
    authorUsername: "rudrakshi",
    college: "LNMIIT",
    category: "Showcase",
    tags: ["NextJS", "React", "OpenSource"],
    votes: 31,
    replies: 9,
    createdAt: "2 days ago",
  },
  {
    id: "offcampus-referral-guide",
    title: "What actually worked for me to land off-campus backend interviews in Noida & Bengaluru",
    body: "Cold emailing engineering managers with a 3-line Loom demo of my deployed project worked 10x better than generic job portal applies.",
    author: "Dheeraj",
    authorUsername: "dheerajydv055",
    college: "Galgotias University",
    category: "Interview",
    tags: ["OffCampus", "Backend", "Resume"],
    votes: 54,
    replies: 15,
    createdAt: "4 days ago",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "ship-first-project",
    title: "Why Shipping 2 Real Deployed Projects Beats 10 Tutorial Clones",
    excerpt:
      "Hiring managers look for proof of ownership, trade-off decisions, and live URLs. Here is how to scope a standout project in two weeks.",
    author: "Priyanshu Mishra",
    readTime: "5 min read",
    category: "Engineering Careers",
    publishedAt: "Dec 10, 2026",
    featured: true,
  },
  {
    id: "hackathon-playbook",
    title: "The 48-Hour Hackathon Playbook: Scoping, Pitching, and Winning",
    excerpt:
      "How top campus teams split frontend, backend, and storytelling so they always finish with a crisp live demo.",
    author: "Rudrakshi Sharma",
    readTime: "7 min read",
    category: "Hackathons",
    publishedAt: "Dec 04, 2026",
  },
  {
    id: "campus-ambassador-guide",
    title: "Building an Active Tech Community on Your College Campus",
    excerpt:
      "Practical lessons from running code sprints, peer code reviews, and resume workshops across CSJAMU and JSSATEN.",
    author: "Isha Verma",
    readTime: "4 min read",
    category: "Community",
    publishedAt: "Nov 26, 2026",
  },
  {
    id: "sql-indexing-deep-dive",
    title: "PostgreSQL Indexing Demystified for Backend Intern Interviews",
    excerpt:
      "B-Tree vs GIN, composite index column order, and reading EXPLAIN ANALYZE without guessing.",
    author: "Dheeraj Yadav",
    readTime: "6 min read",
    category: "Backend",
    publishedAt: "Nov 18, 2026",
  },
];
