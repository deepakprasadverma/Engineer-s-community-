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
  isBrandFeatured?: boolean;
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

export interface TeamItem {
  id: string;
  name: string;
  lead: string;
  college: string;
  needed: string[];
  stack: string[];
  members: string;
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

export interface CommunityState {
  engineers: LeaderboardUser[];
  jobs: JobOpportunity[];
  ambassadors: Ambassador[];
  projects: ProjectItem[];
  hackathons: HackathonItem[];
  discussions: DiscussionItem[];
  teams: TeamItem[];
}

export const INITIAL_COMMUNITY_STATE: CommunityState = {
  engineers: [
    {
      rank: 1,
      name: "Aarav Sharma",
      username: "aarav_sharma",
      college: "NIT Tiruchirappalli",
      level: 6,
      xp: 3840,
      coins: 780,
      projectsCount: 5,
      discussionsCount: 24,
      role: "Full Stack & Systems Engineer",
      skills: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Docker"],
      avatarBg: "from-amber-400 to-orange-500",
      avatarText: "AS",
      bio: "Building open-source developer tools and mentoring campus builders at NIT Trichy.",
    },
    {
      rank: 2,
      name: "Namaste Engineer",
      username: "namaste_engineer",
      college: "Namaste Engineer Core",
      level: 5,
      xp: 2950,
      coins: 650,
      projectsCount: 4,
      discussionsCount: 20,
      role: "Official Community Hub",
      skills: ["React", "Next.js", "TypeScript", "AI", "System Design"],
      avatarBg: "from-slate-800 to-slate-950",
      avatarText: "NE",
      isBrand: true,
      bio: "Official Namaste Engineer community account sharing verified opportunities, challenges, and roadmaps.",
    },
    {
      rank: 3,
      name: "Ananya Iyer",
      username: "ananya_iyer",
      college: "IIT Madras",
      level: 5,
      xp: 2490,
      coins: 540,
      projectsCount: 4,
      discussionsCount: 18,
      role: "AI & Backend Developer",
      skills: ["Python", "FastAPI", "PyTorch", "PostgreSQL", "Redis"],
      avatarBg: "from-orange-500 to-rose-500",
      avatarText: "AI",
      bio: "Researching retrieval pipelines, distributed inference, and clean API architecture.",
    },
    {
      rank: 4,
      name: "Rohan Kulkarni",
      username: "rohan_kulkarni",
      college: "COEP Technological University",
      level: 4,
      xp: 1960,
      coins: 420,
      projectsCount: 3,
      discussionsCount: 15,
      role: "Cloud & DevOps Engineer",
      skills: ["Kubernetes", "Docker", "Terraform", "Go", "Linux"],
      avatarBg: "from-violet-500 to-purple-600",
      avatarText: "RK",
      bio: "Automating CI/CD workflows and building lightweight observability tools for student teams.",
    },
    {
      rank: 5,
      name: "Sneha Nair",
      username: "sneha_nair",
      college: "CUSAT Kochi",
      level: 4,
      xp: 1680,
      coins: 390,
      projectsCount: 3,
      discussionsCount: 21,
      role: "Product & UI Engineer",
      skills: ["React", "Tailwind CSS", "TypeScript", "Figma"],
      avatarBg: "from-emerald-500 to-teal-600",
      avatarText: "SN",
      bio: "Designing accessible interfaces and leading campus design-engineering sprints.",
    },
    {
      rank: 6,
      name: "Vikramaditya Joshi",
      username: "vikram_joshi",
      college: "BITS Pilani",
      level: 3,
      xp: 1240,
      coins: 295,
      projectsCount: 2,
      discussionsCount: 12,
      role: "Backend Engineer",
      skills: ["Node.js", "TypeScript", "MongoDB", "Redis"],
      avatarBg: "from-sky-500 to-blue-600",
      avatarText: "VJ",
      bio: "Interested in high-throughput APIs, fintech infrastructure, and weekend hackathons.",
    },
    {
      rank: 7,
      name: "Meera Deshmukh",
      username: "meera_deshmukh",
      college: "VJTI Mumbai",
      level: 3,
      xp: 980,
      coins: 230,
      projectsCount: 2,
      discussionsCount: 10,
      role: "Frontend Developer",
      skills: ["React", "Next.js", "JavaScript", "CSS"],
      avatarBg: "from-pink-500 to-rose-600",
      avatarText: "MD",
      bio: "Crafting fast web experiences and contributing to student open-source projects.",
    },
    {
      rank: 8,
      name: "Kabir Verma",
      username: "kabir_verma",
      college: "Delhi Technological University",
      level: 2,
      xp: 640,
      coins: 160,
      projectsCount: 1,
      discussionsCount: 8,
      role: "Competitive Programmer",
      skills: ["C++", "DSA", "Python", "SQL"],
      avatarBg: "from-indigo-500 to-blue-700",
      avatarText: "KV",
      bio: "Practicing graph algorithms and preparing for software engineering internships.",
    },
  ],
  jobs: [
    {
      id: "fullstack-intern-spark",
      title: "Full Stack Engineering Intern",
      company: "Spark Digital Architecture",
      location: "Remote · India",
      type: "REMOTE",
      salary: "₹15,000 – ₹25,000 / mo",
      posted: "Today",
      skills: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      monogram: "SD",
      isBrandFeatured: true,
      description:
        "Collaborate with the Spark Digital Architecture product engineering team to build scalable web applications, design systems, and real-time community workflows.",
      applicants: 6,
    },
    {
      id: "backend-dev-finstack",
      title: "Backend Engineer (Node.js / Go)",
      company: "FinStack India",
      location: "Bengaluru",
      type: "Full Time",
      salary: "₹8L – ₹14L / yr",
      posted: "2 days ago",
      skills: ["Go", "Node.js", "PostgreSQL", "Redis", "Docker"],
      monogram: "F",
      description:
        "Architect low-latency payment and ledger APIs with clean observability, automated tests, and fault-tolerant background workers.",
      applicants: 9,
    },
    {
      id: "frontend-eng-veloce",
      title: "Frontend Engineer (React / Next.js)",
      company: "Veloce Cloud",
      location: "Pune · Hybrid",
      type: "Full Time",
      salary: "₹7L – ₹11L / yr",
      posted: "3 days ago",
      skills: ["React", "Next.js", "TypeScript", "Core Web Vitals"],
      monogram: "V",
      description:
        "Own customer-facing developer dashboards, responsive component libraries, and sub-second page transitions.",
      applicants: 7,
    },
    {
      id: "ai-intern-bodhi",
      title: "Applied AI Research Intern",
      company: "Bodhi AI Labs",
      location: "Hyderabad",
      type: "Internship",
      salary: "₹20,000 / mo",
      posted: "4 days ago",
      skills: ["Python", "FastAPI", "RAG", "PyTorch"],
      monogram: "B",
      description:
        "Build evaluation benchmarks and retrieval-augmented developer assistants with citation grounding.",
      applicants: 11,
    },
    {
      id: "devops-trainee-infrasetu",
      title: "Cloud & DevOps Associate",
      company: "InfraSetu Systems",
      location: "Noida",
      type: "Full Time",
      salary: "₹6L – ₹9L / yr",
      posted: "5 days ago",
      skills: ["Linux", "Docker", "Kubernetes", "GitHub Actions"],
      monogram: "I",
      description:
        "Maintain CI/CD pipelines, container registries, and automated staging environments for SaaS engineering teams.",
      applicants: 5,
    },
  ],
  ambassadors: [
    {
      rank: 1,
      name: "Sneha Nair",
      username: "sneha_nair",
      college: "CUSAT Kochi",
      points: 420,
      avatarBg: "from-emerald-500 to-teal-600",
      avatarText: "SN",
    },
    {
      rank: 2,
      name: "Aarav Sharma",
      username: "aarav_sharma",
      college: "NIT Tiruchirappalli",
      points: 315,
      avatarBg: "from-amber-400 to-orange-500",
      avatarText: "AS",
    },
  ],
  projects: [
    {
      id: "bharat-dev-radar",
      title: "DevRadar — Open Internship & Hackathon Tracker",
      tagline:
        "Real-time aggregator for verified Indian engineering internships, fellowships, and campus hackathons.",
      author: "Aarav Sharma",
      authorUsername: "aarav_sharma",
      college: "NIT Tiruchirappalli",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
      lookingForTeam: true,
      stars: 34,
      comments: 8,
      category: "Developer Tools",
      repoUrl: "https://github.com",
      liveUrl: "https://engineers-community.vercel.app",
    },
    {
      id: "query-pulse",
      title: "QueryPulse — Visual SQL EXPLAIN Analyzer",
      tagline:
        "Interactive PostgreSQL query plan visualizer that highlights sequential scans and missing indexes.",
      author: "Ananya Iyer",
      authorUsername: "ananya_iyer",
      college: "IIT Madras",
      tags: ["React", "Python", "FastAPI", "PostgreSQL"],
      lookingForTeam: true,
      stars: 28,
      comments: 6,
      category: "Database Tools",
      repoUrl: "https://github.com",
      liveUrl: "https://engineers-community.vercel.app",
    },
    {
      id: "kube-light",
      title: "KubeLight — Terminal Cluster Health Inspector",
      tagline:
        "Lightweight CLI dashboard for tracking pod restarts, CPU throttling, and staging logs.",
      author: "Rohan Kulkarni",
      authorUsername: "rohan_kulkarni",
      college: "COEP Technological University",
      tags: ["Go", "Docker", "Kubernetes"],
      lookingForTeam: false,
      stars: 22,
      comments: 4,
      category: "DevOps",
      repoUrl: "https://github.com",
      liveUrl: "https://engineers-community.vercel.app",
    },
  ],
  hackathons: [
    {
      id: "namaste-build-sprint",
      title: "Namaste Engineer Winter Build Sprint",
      organizer: "Namaste Engineer & Spark Digital Architecture",
      status: "Live Now",
      mode: "Online",
      prizePool: "₹1,00,000",
      dateRange: "Dec 15 – Dec 24, 2026",
      location: "Pan-India (Online)",
      participants: 145,
      tags: ["Next.js", "AI Tools", "Open Source"],
      description:
        "Ship practical developer tools, campus utilities, or AI workflows in a 7-day community build sprint.",
    },
    {
      id: "deccan-infra-hack",
      title: "Deccan Cloud & Systems Hack",
      organizer: "COEP & Pune Tech Guild",
      status: "Upcoming",
      mode: "Hybrid",
      prizePool: "₹80,000",
      dateRange: "Jan 22 – Jan 24, 2027",
      location: "Pune + Online",
      participants: 92,
      tags: ["Go", "Kubernetes", "FinTech"],
      description:
        "48-hour systems and backend engineering challenge focused on reliability and observability.",
    },
    {
      id: "south-campus-codefest",
      title: "Campus CodeFest 2026",
      organizer: "NIT Trichy Chapter",
      status: "Past",
      mode: "In-Person",
      prizePool: "₹50,000",
      dateRange: "Oct 10 – Oct 12, 2026",
      location: "Tiruchirappalli",
      participants: 210,
      tags: ["React", "Full Stack", "EdTech"],
      description:
        "Annual student engineering sprint featuring live product demos and alumni mentorship.",
    },
  ],
  discussions: [
    {
      id: "how-to-build-proof-of-work",
      title:
        "What kind of backend or full-stack projects actually stand out in fresher interviews?",
      body: "Instead of cloning another e-commerce site, what real engineering problems (caching, queues, auth, deployment) should we showcase on Namaste Engineer?",
      author: "Kabir Verma",
      authorUsername: "kabir_verma",
      college: "Delhi Technological University",
      category: "Questions",
      tags: ["Projects", "Interviews", "Backend"],
      votes: 29,
      replies: 11,
      createdAt: "4 hours ago",
    },
    {
      id: "postgres-indexing-notes",
      title:
        "Practical PostgreSQL indexing & EXPLAIN ANALYZE cheatsheet for internships",
      body: "Shared my concise notes on B-Tree composite indexes, partial indexes, and eliminating N+1 queries in Next.js + Prisma apps.",
      author: "Ananya Iyer",
      authorUsername: "ananya_iyer",
      college: "IIT Madras",
      category: "Resources",
      tags: ["PostgreSQL", "Performance", "Backend"],
      votes: 44,
      replies: 14,
      createdAt: "1 day ago",
    },
    {
      id: "devradar-launch",
      title:
        "Launched DevRadar to track verified Indian internships — looking for 2 React contributors!",
      body: "Built the initial scraper and UI in Next.js + TypeScript. Would love feedback on filtering UX and mobile layout.",
      author: "Aarav Sharma",
      authorUsername: "aarav_sharma",
      college: "NIT Tiruchirappalli",
      category: "Showcase",
      tags: ["NextJS", "OpenSource", "TypeScript"],
      votes: 33,
      replies: 9,
      createdAt: "2 days ago",
    },
  ],
  teams: [
    {
      id: "devradar-squad",
      name: "DevRadar Core Squad",
      lead: "Aarav Sharma",
      college: "NIT Tiruchirappalli",
      needed: ["Frontend React Dev", "QA / Playwright"],
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      members: "2 / 4",
    },
    {
      id: "querypulse-team",
      name: "QueryPulse Builders",
      lead: "Ananya Iyer",
      college: "IIT Madras",
      needed: ["UI Engineer"],
      stack: ["React", "Python", "FastAPI"],
      members: "3 / 4",
    },
    {
      id: "kubelight-oss",
      name: "KubeLight Maintainers",
      lead: "Rohan Kulkarni",
      college: "COEP Technological University",
      needed: ["Go Contributor", "Docs Writer"],
      stack: ["Go", "Docker", "Kubernetes"],
      members: "2 / 3",
    },
  ],
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "ship-real-work",
    title: "Why Proof-of-Work Projects Beat Generic Tutorial Clones",
    excerpt:
      "How documenting architecture trade-offs, live deployments, and real metrics helps Indian engineering students stand out.",
    author: "Aarav Sharma",
    readTime: "5 min read",
    category: "Engineering Careers",
    publishedAt: "Dec 12, 2026",
    featured: true,
  },
  {
    id: "design-systems-spark",
    title: "Building Clean, Accessible Developer UIs with Tailwind & Next.js",
    excerpt:
      "Practical architecture patterns from Spark Digital Architecture on token discipline, typography, and fast page loads.",
    author: "Sneha Nair",
    readTime: "6 min read",
    category: "Frontend",
    publishedAt: "Dec 06, 2026",
  },
  {
    id: "hackathon-execution",
    title: "How to Scope and Ship a Winning Hackathon MVP in 48 Hours",
    excerpt:
      "Split responsibilities cleanly, freeze scope early, and keep your demo reliable from first commit to final pitch.",
    author: "Rohan Kulkarni",
    readTime: "4 min read",
    category: "Hackathons",
    publishedAt: "Nov 28, 2026",
  },
  {
    id: "postgres-basics",
    title: "PostgreSQL Indexing & Query Plans Every Backend Intern Should Know",
    excerpt:
      "Understand B-Tree index order, EXPLAIN ANALYZE, and connection pooling before your next technical round.",
    author: "Ananya Iyer",
    readTime: "7 min read",
    category: "Backend",
    publishedAt: "Nov 19, 2026",
  },
];
