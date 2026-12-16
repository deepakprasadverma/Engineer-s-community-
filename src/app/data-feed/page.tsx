"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  Crown,
  Database,
  FolderGit2,
  MessageSquare,
  RotateCcw,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useCommunity } from "@/context/CommunityContext";
import { DiscussionItem, HackathonItem, JobOpportunity } from "@/data/community";

type FeedTab =
  | "engineer"
  | "job"
  | "project"
  | "ambassador"
  | "hackathon"
  | "discussion";

export default function DataFeedPage() {
  const {
    engineers,
    jobs,
    projects,
    ambassadors,
    hackathons,
    discussions,
    addEngineer,
    removeEngineer,
    addJob,
    removeJob,
    addProject,
    removeProject,
    addAmbassador,
    addHackathon,
    addDiscussion,
    clearAllData,
    resetSampleData,
  } = useCommunity();

  const [tab, setTab] = useState<FeedTab>("engineer");
  const [notice, setNotice] = useState("");

  // Engineer form
  const [engName, setEngName] = useState("");
  const [engCollege, setEngCollege] = useState("");
  const [engRole, setEngRole] = useState("");
  const [engSkills, setEngSkills] = useState("React, TypeScript, Node.js");
  const [engXp, setEngXp] = useState("500");

  // Job form
  const [jobTitle, setJobTitle] = useState("");
  const [jobCompany, setJobCompany] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobType, setJobType] = useState<JobOpportunity["type"]>("Full Time");
  const [jobSalary, setJobSalary] = useState("");
  const [jobSkills, setJobSkills] = useState("TypeScript, Next.js");
  const [jobDesc, setJobDesc] = useState("");

  // Project form
  const [projTitle, setProjTitle] = useState("");
  const [projTagline, setProjTagline] = useState("");
  const [projAuthor, setProjAuthor] = useState("");
  const [projCollege, setProjCollege] = useState("");
  const [projTags, setProjTags] = useState("Next.js, Tailwind CSS");

  // Ambassador form
  const [ambName, setAmbName] = useState("");
  const [ambCollege, setAmbCollege] = useState("");
  const [ambPoints, setAmbPoints] = useState("250");

  // Hackathon form
  const [hackTitle, setHackTitle] = useState("");
  const [hackOrg, setHackOrg] = useState("Namaste Engineer");
  const [hackMode, setHackMode] = useState<HackathonItem["mode"]>("Online");
  const [hackStatus, setHackStatus] =
    useState<HackathonItem["status"]>("Upcoming");
  const [hackPrize, setHackPrize] = useState("₹50,000");
  const [hackDate, setHackDate] = useState("Jan 2027");
  const [hackDesc, setHackDesc] = useState("");

  // Discussion form
  const [discTitle, setDiscTitle] = useState("");
  const [discBody, setDiscBody] = useState("");
  const [discAuthor, setDiscAuthor] = useState("");
  const [discCat, setDiscCat] =
    useState<DiscussionItem["category"]>("Questions");

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3500);
  };

  return (
    <AppShell
      title="Live Community Data Feed"
      subtitle="Feed real Engineers, Jobs, Projects, Ambassadors, Hackathons, and Discussions. Everything added here updates the Homepage, Stats, Leaderboard, and subpages live."
    >
      {/* Top Action Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-primary">
            <Database className="h-4 w-4" />
            Live Store Active
          </span>
          <span className="text-muted-foreground">
            {engineers.length} Engineers · {jobs.length} Jobs ·{" "}
            {projects.length} Projects · {ambassadors.length} Ambassadors ·{" "}
            {hackathons.length} Hackathons · {discussions.length} Discussions
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              clearAllData();
              flash("Cleared sample data. Feed your real entries below!");
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-destructive/40 bg-destructive/10 px-3 text-xs font-semibold text-destructive hover:bg-destructive/15"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear All (Real-Only Mode)
          </button>
          <button
            type="button"
            onClick={() => {
              resetSampleData();
              flash("Restored Namaste Engineer starter data.");
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-muted"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Starter Data
          </button>
        </div>
      </div>

      {notice && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-400">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{notice}</span>
          <Link href="/" className="ml-auto underline">
            View Homepage →
          </Link>
        </div>
      )}

      {/* Feed Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { id: "engineer", label: "Add Engineer", icon: Users },
          { id: "job", label: "Post Job", icon: Briefcase },
          { id: "project", label: "Add Project", icon: FolderGit2 },
          { id: "ambassador", label: "Add Ambassador", icon: Crown },
          { id: "hackathon", label: "Add Hackathon", icon: Trophy },
          { id: "discussion", label: "Add Discussion", icon: MessageSquare },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as FeedTab)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                tab === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Form Area */}
        <div className="min-w-0 rounded-2xl border border-border bg-card p-6 lg:col-span-6">
          {tab === "engineer" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!engName.trim() || !engCollege.trim()) return;
                addEngineer({
                  name: engName,
                  college: engCollege,
                  role: engRole,
                  skills: engSkills
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                  xp: Number(engXp) || 200,
                });
                flash(`Added engineer "${engName}" to live leaderboard!`);
                setEngName("");
                setEngCollege("");
                setEngRole("");
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-lg font-bold">
                Feed Real Engineer
              </h2>
              <input
                type="text"
                required
                value={engName}
                onChange={(e) => setEngName(e.target.value)}
                placeholder="Full Name (e.g. Deepak Verma)"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="text"
                required
                value={engCollege}
                onChange={(e) => setEngCollege(e.target.value)}
                placeholder="College / Organization"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="text"
                value={engRole}
                onChange={(e) => setEngRole(e.target.value)}
                placeholder="Role (e.g. Full Stack Engineer)"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={engSkills}
                  onChange={(e) => setEngSkills(e.target.value)}
                  placeholder="Skills (comma separated)"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="number"
                  min={0}
                  value={engXp}
                  onChange={(e) => setEngXp(e.target.value)}
                  placeholder="XP"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Save Engineer Live
              </button>
            </form>
          )}

          {tab === "job" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!jobTitle.trim() || !jobCompany.trim()) return;
                addJob({
                  title: jobTitle,
                  company: jobCompany,
                  location: jobLocation,
                  type: jobType,
                  salary: jobSalary,
                  skills: jobSkills
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                  description:
                    jobDesc || `Open engineering role at ${jobCompany}.`,
                });
                flash(`Posted "${jobTitle}" at ${jobCompany}!`);
                setJobTitle("");
                setJobCompany("");
                setJobLocation("");
                setJobSalary("");
                setJobDesc("");
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-lg font-bold">
                Post Real Opportunity
              </h2>
              <input
                type="text"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Job Title (e.g. Next.js Developer)"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="text"
                required
                value={jobCompany}
                onChange={(e) => setJobCompany(e.target.value)}
                placeholder="Company Name (e.g. Spark Digital Architecture)"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={jobLocation}
                  onChange={(e) => setJobLocation(e.target.value)}
                  placeholder="Location (e.g. Noida / Remote)"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <select
                  value={jobType}
                  onChange={(e) =>
                    setJobType(e.target.value as JobOpportunity["type"])
                  }
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Internship">Internship</option>
                  <option value="REMOTE">REMOTE</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={jobSalary}
                  onChange={(e) => setJobSalary(e.target.value)}
                  placeholder="Salary / Stipend"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  value={jobSkills}
                  onChange={(e) => setJobSkills(e.target.value)}
                  placeholder="Skills"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Role description..."
                className="w-full rounded-lg border border-input bg-background p-3 text-sm"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Publish Job Live
              </button>
            </form>
          )}

          {tab === "project" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!projTitle.trim() || !projTagline.trim()) return;
                addProject({
                  title: projTitle,
                  tagline: projTagline,
                  author: projAuthor || "Namaste Engineer Builder",
                  college: projCollege || "Namaste Engineer",
                  tags: projTags
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                  lookingForTeam: true,
                });
                flash(`Added project "${projTitle}"!`);
                setProjTitle("");
                setProjTagline("");
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-lg font-bold">
                Feed Real Project
              </h2>
              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project Title"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <textarea
                rows={3}
                required
                value={projTagline}
                onChange={(e) => setProjTagline(e.target.value)}
                placeholder="What does it build or solve?"
                className="w-full rounded-lg border border-input bg-background p-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={projAuthor}
                  onChange={(e) => setProjAuthor(e.target.value)}
                  placeholder="Builder Name"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  value={projCollege}
                  onChange={(e) => setProjCollege(e.target.value)}
                  placeholder="College"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <input
                type="text"
                value={projTags}
                onChange={(e) => setProjTags(e.target.value)}
                placeholder="Tech Stack (comma separated)"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Publish Project Live
              </button>
            </form>
          )}

          {tab === "ambassador" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!ambName.trim() || !ambCollege.trim()) return;
                addAmbassador({
                  name: ambName,
                  college: ambCollege,
                  points: Number(ambPoints) || 100,
                });
                flash(`Added Campus Ambassador "${ambName}"!`);
                setAmbName("");
                setAmbCollege("");
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-lg font-bold">
                Feed Campus Ambassador
              </h2>
              <input
                type="text"
                required
                value={ambName}
                onChange={(e) => setAmbName(e.target.value)}
                placeholder="Ambassador Name"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="text"
                required
                value={ambCollege}
                onChange={(e) => setAmbCollege(e.target.value)}
                placeholder="College / University"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="number"
                min={0}
                value={ambPoints}
                onChange={(e) => setAmbPoints(e.target.value)}
                placeholder="Points"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Save Ambassador Live
              </button>
            </form>
          )}

          {tab === "hackathon" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!hackTitle.trim()) return;
                addHackathon({
                  title: hackTitle,
                  organizer: hackOrg,
                  status: hackStatus,
                  mode: hackMode,
                  prizePool: hackPrize,
                  dateRange: hackDate,
                  location: hackMode === "Online" ? "Online" : "India",
                  tags: ["Engineering", "Community"],
                  description:
                    hackDesc || "Community hackathon on Namaste Engineer.",
                });
                flash(`Added hackathon "${hackTitle}"!`);
                setHackTitle("");
                setHackDesc("");
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-lg font-bold">Feed Hackathon</h2>
              <input
                type="text"
                required
                value={hackTitle}
                onChange={(e) => setHackTitle(e.target.value)}
                placeholder="Hackathon Name"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={hackOrg}
                  onChange={(e) => setHackOrg(e.target.value)}
                  placeholder="Organizer"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  value={hackPrize}
                  onChange={(e) => setHackPrize(e.target.value)}
                  placeholder="Prize Pool"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={hackStatus}
                  onChange={(e) =>
                    setHackStatus(e.target.value as HackathonItem["status"])
                  }
                  className="h-10 rounded-lg border border-input bg-background px-2 text-xs"
                >
                  <option value="Live Now">Live Now</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Past">Past</option>
                </select>
                <select
                  value={hackMode}
                  onChange={(e) =>
                    setHackMode(e.target.value as HackathonItem["mode"])
                  }
                  className="h-10 rounded-lg border border-input bg-background px-2 text-xs"
                >
                  <option value="Online">Online</option>
                  <option value="In-Person">In-Person</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
                <input
                  type="text"
                  value={hackDate}
                  onChange={(e) => setHackDate(e.target.value)}
                  placeholder="Dates"
                  className="h-10 rounded-lg border border-input bg-background px-2 text-xs"
                />
              </div>
              <textarea
                rows={2}
                value={hackDesc}
                onChange={(e) => setHackDesc(e.target.value)}
                placeholder="Description..."
                className="w-full rounded-lg border border-input bg-background p-3 text-sm"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Publish Hackathon Live
              </button>
            </form>
          )}

          {tab === "discussion" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!discTitle.trim() || !discBody.trim()) return;
                addDiscussion({
                  title: discTitle,
                  body: discBody,
                  author: discAuthor || "Community Engineer",
                  college: "Namaste Engineer",
                  category: discCat,
                });
                flash("Published discussion thread!");
                setDiscTitle("");
                setDiscBody("");
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-lg font-bold">
                Feed Discussion
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={discAuthor}
                  onChange={(e) => setDiscAuthor(e.target.value)}
                  placeholder="Author Name"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <select
                  value={discCat}
                  onChange={(e) =>
                    setDiscCat(e.target.value as DiscussionItem["category"])
                  }
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="Questions">Questions</option>
                  <option value="Resources">Resources</option>
                  <option value="Showcase">Showcase</option>
                  <option value="Interview">Interview</option>
                </select>
              </div>
              <input
                type="text"
                required
                value={discTitle}
                onChange={(e) => setDiscTitle(e.target.value)}
                placeholder="Discussion Title"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <textarea
                rows={3}
                required
                value={discBody}
                onChange={(e) => setDiscBody(e.target.value)}
                placeholder="Write your post..."
                className="w-full rounded-lg border border-input bg-background p-3 text-sm"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Publish Discussion Live
              </button>
            </form>
          )}
        </div>

        {/* Live Records Inspector */}
        <div className="min-w-0 space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-base font-bold text-foreground">
              Current Live Records
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Remove individual items or inspect what is currently rendered on
              the homepage and community tabs.
            </p>

            <div className="mt-4 space-y-4 max-h-[420px] overflow-y-auto pr-1">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Engineers ({engineers.length})
                </h4>
                <div className="mt-2 space-y-1.5">
                  {engineers.map((u) => (
                    <div
                      key={u.username}
                      className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-3 py-2 text-xs"
                    >
                      <span className="truncate font-medium">
                        #{u.rank} {u.name} · {u.college} ({u.xp} XP)
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEngineer(u.username)}
                        className="ml-2 text-muted-foreground hover:text-destructive"
                        title="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Jobs ({jobs.length})
                </h4>
                <div className="mt-2 space-y-1.5">
                  {jobs.map((j) => (
                    <div
                      key={j.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-3 py-2 text-xs"
                    >
                      <span className="truncate font-medium">
                        {j.title} — {j.company}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeJob(j.id)}
                        className="ml-2 text-muted-foreground hover:text-destructive"
                        title="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Projects ({projects.length})
                </h4>
                <div className="mt-2 space-y-1.5">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-surface/50 px-3 py-2 text-xs"
                    >
                      <span className="truncate font-medium">{p.title}</span>
                      <button
                        type="button"
                        onClick={() => removeProject(p.id)}
                        className="ml-2 text-muted-foreground hover:text-destructive"
                        title="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
