"use client";

import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, MapPin, Plus, Trophy, Users, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useCommunity } from "@/context/CommunityContext";
import { HackathonItem } from "@/data/community";

const STATUS_TABS = ["All", "Live Now", "Upcoming", "Past"] as const;
const MODE_FILTERS = ["All modes", "Online", "In-Person", "Hybrid"] as const;

export default function HackathonsPage() {
  const { hackathons, addHackathon, registerHackathon, registeredHackathonIds } =
    useCommunity();
  const [statusTab, setStatusTab] =
    useState<(typeof STATUS_TABS)[number]>("All");
  const [modeFilter, setModeFilter] =
    useState<(typeof MODE_FILTERS)[number]>("All modes");
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState("");
  const [organizer, setOrganizer] = useState("Namaste Engineer");
  const [prizePool, setPrizePool] = useState("₹50,000");
  const [dateRange, setDateRange] = useState("Feb 2027");
  const [location, setLocation] = useState("Pan-India (Online)");
  const [mode, setMode] = useState<HackathonItem["mode"]>("Online");
  const [status, setStatus] = useState<HackathonItem["status"]>("Upcoming");
  const [description, setDescription] = useState("");

  const filtered = useMemo(() => {
    return hackathons.filter((h) => {
      const sMatch = statusTab === "All" || h.status === statusTab;
      const mMatch = modeFilter === "All modes" || h.mode === modeFilter;
      return sMatch && mMatch;
    });
  }, [hackathons, statusTab, modeFilter]);

  const handleHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addHackathon({
      title,
      organizer,
      status,
      mode,
      prizePool,
      dateRange,
      location,
      tags: ["Engineering", mode],
      description: description || "Community hackathon hosted on Namaste Engineer.",
    });
    setTitle("");
    setDescription("");
    setShowModal(false);
  };

  return (
    <AppShell
      title="Win Hackathons"
      subtitle="Find teammates, join build sprints across India, and compete for prizes on Namaste Engineer."
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                statusTab === tab
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {MODE_FILTERS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                modeFilter === m
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Host Hackathon
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((hack) => {
          const isJoined = !!registeredHackathonIds[hack.id];
          return (
            <div
              key={hack.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      hack.status === "Live Now"
                        ? "bg-emerald-500/15 text-emerald-600"
                        : hack.status === "Upcoming"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {hack.status}
                  </span>
                  <span className="rounded-md border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {hack.mode}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-foreground">
                  {hack.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  Organized by {hack.organizer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {hack.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span className="font-bold text-foreground">
                      {hack.prizePool}
                    </span>{" "}
                    prizes
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    <span>{hack.participants} builders</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{hack.dateRange}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{hack.location}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {hack.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                {hack.status === "Past" ? (
                  <span className="text-xs font-medium text-muted-foreground">
                    Submissions closed · Winners announced
                  </span>
                ) : isJoined ? (
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Registered for Hackathon
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => registerHackathon(hack.id)}
                    className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Register / Find Teammates
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Host Hackathon</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleHost} className="mt-4 space-y-3.5">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Hackathon Title"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={organizer}
                  onChange={(e) => setOrganizer(e.target.value)}
                  placeholder="Organizer"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  value={prizePool}
                  onChange={(e) => setPrizePool(e.target.value)}
                  placeholder="Prize Pool"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as HackathonItem["status"])
                  }
                  className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="Live Now">Live Now</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Past">Past</option>
                </select>
                <select
                  value={mode}
                  onChange={(e) =>
                    setMode(e.target.value as HackathonItem["mode"])
                  }
                  className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="Online">Online</option>
                  <option value="In-Person">In-Person</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  placeholder="Dates"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Hackathon tracks and details..."
                className="w-full rounded-lg border border-input bg-background p-3 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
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
                  Publish Hackathon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
