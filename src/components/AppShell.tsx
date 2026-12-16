"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Compass,
  Database,
  FolderGit2,
  Home,
  MessageSquare,
  Moon,
  Search,
  Sparkles,
  Sun,
  Trophy,
  Users,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface AppShellProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const NAV_ITEMS = [
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "Hackathons", href: "/hackathons", icon: Trophy },
  { label: "AI Roadmap", href: "/ai-roadmap", icon: Sparkles },
  { label: "Discuss", href: "/discuss", icon: MessageSquare },
  { label: "Leaderboard", href: "/leaderboard", icon: Users },
  { label: "Feed Data", href: "/data-feed", icon: Database },
];

export function AppShell({ children, title, subtitle }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [light, setLight] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setLight(isLight);
  }, []);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    if (next) {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground pb-20 md:pb-0">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <Link href="/" className="inline-flex items-center gap-2 shrink-0">
              <BrandLogo size={36} />
            </Link>

            <nav className="hidden xl:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <form
              onSubmit={handleSearch}
              className="relative hidden sm:block w-48 md:w-56"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search engineers, projects..."
                className="h-9 w-full rounded-lg border border-input bg-surface pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </form>

            <Link
              href="/data-feed"
              className="xl:hidden inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-semibold text-foreground hover:border-primary/40"
            >
              <Database className="h-3.5 w-3.5 text-primary" />
              <span className="hidden xs:inline">Feed</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch theme"
              title={light ? "Switch to matte black theme" : "Switch to light theme"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
            >
              {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <Link
              href="/login"
              className="inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-9 items-center rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-8">
            {title && (
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </main>

      <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/95 backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-5 h-16">
          <Link
            href="/"
            className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          <Link
            href="/explore"
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              pathname === "/explore" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Explore</span>
          </Link>
          <Link
            href="/projects"
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              pathname === "/projects" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <FolderGit2 className="h-4 w-4" />
            <span>Projects</span>
          </Link>
          <Link
            href="/jobs"
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              pathname === "/jobs" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Briefcase className="h-4 w-4" />
            <span>Jobs</span>
          </Link>
          <Link
            href="/data-feed"
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              pathname === "/data-feed"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Database className="h-4 w-4" />
            <span>Feed</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
