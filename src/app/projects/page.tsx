"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  FolderGit2,
  MessageSquare,
  Plus,
  Star,
  X,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useCommunity } from "@/context/CommunityContext";

const STACK_CHIPS = [
  "All",
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "Go",
  "Docker",
];

export default function ProjectsPage() {
  const { projects, addProject, toggleStarProject, starredProjectIds } =
    useCommunity();
  const [selectedChip, setSelectedChip] = useState("All");
  const [lookingForTeamOnly, setLookingForTeamOnly] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newCollege, setNewCollege] = useState("");
  const [newTags, setNewTags] = useState("Next.js, TypeScript");
  const [newLooking, setNewLooking] = useState(true);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const chipMatch =
        selectedChip === "All" ||
        p.tags.some((t) => t.toLowerCase() === selectedChip.toLowerCase());
      const teamMatch = !lookingForTeamOnly || p.lookingForTeam;
      return chipMatch && teamMatch;
    });
  }, [projects, selectedChip, lookingForTeamOnly]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTagline.trim()) return;
    addProject({
      title: newTitle,
      tagline: newTagline,
      author: newAuthor || "Namaste Engineer Builder",
      college: newCollege || "Namaste Engineer Community",
      tags: newTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      lookingForTeam: newLooking,
    });
    setNewTitle("");
    setNewTagline("");
    setNewAuthor("");
    setNewCollege("");
    setShowModal(false);
  };

  return (
    <AppShell
      title="Showcase Projects"
      subtitle="Show the Namaste Engineer community what you've built, gather peer feedback, and recruit teammates."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {STACK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setSelectedChip(chip)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedChip === chip
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={lookingForTeamOnly}
              onChange={(e) => setLookingForTeamOnly(e.target.checked)}
              className="accent-primary"
            />
            Looking for team
          </label>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            New Project
          </button>
        </div>
      </div>

      <p className="mb-4 text-xs font-medium text-muted-foreground">
        Showing {filtered.length} live project{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((project) => {
          const isStarred = !!starredProjectIds[project.id];
          return (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {project.category}
                  </span>
                  {project.lookingForTeam && (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                      Looking for team
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-lg font-bold text-foreground">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div className="text-xs text-muted-foreground">
                  Built by{" "}
                  <Link
                    href={`/u/${project.authorUsername}`}
                    className="font-semibold text-foreground hover:text-primary"
                  >
                    {project.author}
                  </Link>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleStarProject(project.id)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isStarred
                        ? "border-amber-400 bg-amber-500/10 text-amber-600"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${
                        isStarred ? "fill-amber-500 text-amber-500" : ""
                      }`}
                    />
                    {project.stars}
                  </button>

                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {project.comments}
                  </span>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Repo
                    <ExternalLink className="h-3 w-3" />
                  </a>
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
                Submit a Project
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. CampusRide — Peer Carpool App"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="Builder name"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">
                    College
                  </label>
                  <input
                    type="text"
                    value={newCollege}
                    onChange={(e) => setNewCollege(e.target.value)}
                    placeholder="College name"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Short Tagline
                </label>
                <textarea
                  rows={3}
                  required
                  value={newTagline}
                  onChange={(e) => setNewTagline(e.target.value)}
                  placeholder="Describe what problem it solves and your stack..."
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-foreground">
                <input
                  type="checkbox"
                  checked={newLooking}
                  onChange={(e) => setNewLooking(e.target.checked)}
                  className="accent-primary"
                />
                Looking for contributors / teammates
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-10 rounded-lg border border-border px-4 text-sm font-medium text-foreground hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
