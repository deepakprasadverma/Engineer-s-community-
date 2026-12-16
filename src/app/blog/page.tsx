"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_ARTICLES } from "@/data/community";

const CATEGORIES = ["All", "Engineering Careers", "Frontend", "Hackathons", "Backend"] as const;

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const articles = useMemo(() => {
    return BLOG_ARTICLES.filter((a) => {
      const catMatch = category === "All" || a.category === category;
      const qMatch =
        !search.trim() ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(search.toLowerCase());
      return catMatch && qMatch;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <BookOpen className="h-3.5 w-3.5" />
              Knowledge Hub
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Namaste Engineer Blog
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Engineering guides, career playbooks, and architecture deep dives
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
                    {article.category}
                  </span>
                  <span className="text-muted-foreground">
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-foreground">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 border-t border-border pt-3 text-xs text-muted-foreground">
                By{" "}
                <span className="font-semibold text-foreground">
                  {article.author}
                </span>{" "}
                · {article.publishedAt}
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
