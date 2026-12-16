"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowBigUp, MessageSquare, Plus, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useCommunity } from "@/context/CommunityContext";
import { DiscussionItem } from "@/data/community";

const SORTS = ["Latest", "Most Votes", "Unanswered"] as const;
const CATEGORIES = ["All", "Questions", "Resources", "Showcase", "Interview"] as const;

export default function DiscussPage() {
  const {
    discussions,
    addDiscussion,
    toggleUpvoteDiscussion,
    upvotedDiscussionIds,
  } = useCommunity();
  const [sortBy, setSortBy] = useState<(typeof SORTS)[number]>("Latest");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("");
  const [newCategory, setNewCategory] =
    useState<DiscussionItem["category"]>("Questions");

  const filtered = useMemo(() => {
    let list = discussions.filter(
      (d) => category === "All" || d.category === category
    );
    if (sortBy === "Most Votes") {
      list = [...list].sort((a, b) => b.votes - a.votes);
    } else if (sortBy === "Unanswered") {
      list = list.filter((d) => d.replies < 10);
    }
    return list;
  }, [discussions, sortBy, category]);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addDiscussion({
      title,
      body,
      author: author || "Community Engineer",
      college: "Namaste Engineer",
      category: newCategory,
    });
    setTitle("");
    setBody("");
    setAuthor("");
    setShowModal(false);
  };

  return (
    <AppShell
      title="Community Discussions"
      subtitle="Ask questions, share interview experiences, and discuss engineering architecture on Namaste Engineer."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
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

        <div className="flex flex-wrap items-center gap-2">
          {SORTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSortBy(s)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                sortBy === s
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              {s}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            New Post
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => {
          const isUp = !!upvotedDiscussionIds[item.id];
          return (
            <div
              key={item.id}
              className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30"
            >
              <button
                type="button"
                onClick={() => toggleUpvoteDiscussion(item.id)}
                className={`flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-xl border text-xs font-bold transition-colors ${
                  isUp
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                <ArrowBigUp className={`h-4 w-4 ${isUp ? "fill-primary" : ""}`} />
                <span>{item.votes}</span>
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {item.category}
                  </span>
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-medium text-muted-foreground"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <h2 className="mt-2 text-base font-bold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.body}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span>
                    Posted by{" "}
                    <Link
                      href={`/u/${item.authorUsername}`}
                      className="font-semibold text-foreground hover:text-primary"
                    >
                      {item.author}
                    </Link>{" "}
                    · {item.college}
                  </span>
                  <span>{item.createdAt}</span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {item.replies} replies
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-foreground">
                Start a Discussion
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handlePost} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as DiscussionItem["category"])
                    }
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  >
                    <option value="Questions">Questions</option>
                    <option value="Resources">Resources</option>
                    <option value="Showcase">Showcase</option>
                    <option value="Interview">Interview</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Engineer name"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ask a question or share a resource..."
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-10 rounded-lg border border-border px-4 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
