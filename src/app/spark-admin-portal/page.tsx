"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  Crown,
  Database,
  Download,
  ExternalLink,
  FolderGit2,
  Lock,
  LogOut,
  MessageSquare,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Trophy,
  Upload,
  Users,
  UsersRound,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCommunity } from "@/context/CommunityContext";
import {
  CommunityState,
  DiscussionItem,
  HackathonItem,
  JobOpportunity,
} from "@/data/community";

const ADMIN_PASSCODE = "SDA@2026";
const AUTH_STORAGE_KEY = "ne_spark_admin_unlocked";

type AdminTab =
  | "engineers"
  | "jobs"
  | "projects"
  | "ambassadors"
  | "hackathons"
  | "discussions"
  | "teams"
  | "backup";

export default function SparkAdminPortalPage() {
  const {
    engineers,
    jobs,
    projects,
    ambassadors,
    hackathons,
    discussions,
    teams,
    stats,
    addEngineer,
    updateEngineerXp,
    removeEngineer,
    addJob,
    removeJob,
    addProject,
    removeProject,
    addAmbassador,
    removeAmbassador,
    addHackathon,
    removeHackathon,
    addDiscussion,
    removeDiscussion,
    addTeam,
    removeTeam,
    importCommunityState,
    clearAllData,
    resetSampleData,
  } = useCommunity();

  const [unlocked, setUnlocked] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<AdminTab>("engineers");
  const [notice, setNotice] = useState("");

  // Engineer form
  const [engName, setEngName] = useState("");
  const [engCollege, setEngCollege] = useState("");
  const [engRole, setEngRole] = useState("");
  const [engSkills, setEngSkills] = useState("React, TypeScript, Node.js");
  const [engXp, setEngXp] = useState("500");
  const [engBio, setEngBio] = useState("");

  // Job form
  const [jobTitle, setJobTitle] = useState("");
  const [jobCompany, setJobCompany] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobType, setJobType] = useState<JobOpportunity["type"]>("Full Time");
  const [jobSalary, setJobSalary] = useState("");
  const [jobSkills, setJobSkills] = useState("TypeScript, Next.js");
  const [jobDesc, setJobDesc] = useState("");
  const [jobFeatured, setJobFeatured] = useState(false);

  // Project form
  const [projTitle, setProjTitle] = useState("");
  const [projTagline, setProjTagline] = useState("");
  const [projAuthor, setProjAuthor] = useState("");
  const [projCollege, setProjCollege] = useState("");
  const [projCategory, setProjCategory] = useState("Developer Tools");
  const [projTags, setProjTags] = useState("Next.js, Tailwind CSS");
  const [projRepo, setProjRepo] = useState("https://github.com");
  const [projLooking, setProjLooking] = useState(true);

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
  const [hackLocation, setHackLocation] = useState("Pan-India (Online)");
  const [hackDesc, setHackDesc] = useState("");

  // Discussion form
  const [discTitle, setDiscTitle] = useState("");
  const [discBody, setDiscBody] = useState("");
  const [discAuthor, setDiscAuthor] = useState("");
  const [discCat, setDiscCat] =
    useState<DiscussionItem["category"]>("Questions");
  const [discTags, setDiscTags] = useState("Career, Engineering");

  // Team form
  const [teamName, setTeamName] = useState("");
  const [teamLead, setTeamLead] = useState("");
  const [teamCollege, setTeamCollege] = useState("");
  const [teamNeeded, setTeamNeeded] = useState("Backend Dev, Designer");
  const [teamStack, setTeamStack] = useState("Next.js, PostgreSQL");
  const [teamMembers, setTeamMembers] = useState("2 / 4");

  // Backup JSON
  const [jsonInput, setJsonInput] = useState("");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3500);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setAuthError("");
      try {
        sessionStorage.setItem(AUTH_STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setAuthError("Invalid admin passcode.");
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPasscodeInput("");
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleExportJson = () => {
    const payload: CommunityState = {
      engineers,
      jobs,
      ambassadors,
      projects,
      hackathons,
      discussions,
      teams,
    };
    const text = JSON.stringify(payload, null, 2);
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "namaste-engineer-data.json";
    a.click();
    URL.revokeObjectURL(url);
    flash("Exported live community JSON backup.");
  };

  const handleImportJson = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(jsonInput) as CommunityState;
      if (
        !parsed ||
        !Array.isArray(parsed.engineers) ||
        !Array.isArray(parsed.jobs)
      ) {
        flash("Invalid JSON structure: expected engineers and jobs arrays.");
        return;
      }
      importCommunityState({
        engineers: parsed.engineers ?? [],
        jobs: parsed.jobs ?? [],
        ambassadors: parsed.ambassadors ?? [],
        projects: parsed.projects ?? [],
        hackathons: parsed.hackathons ?? [],
        discussions: parsed.discussions ?? [],
        teams: parsed.teams ?? [],
      });
      setJsonInput("");
      flash("Imported JSON data into live site!");
    } catch {
      flash("Failed to parse JSON. Please check formatting.");
    }
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 text-foreground">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl">
          <div className="text-center">
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-display text-2xl font-extrabold">
              Admin Control Portal
            </h1>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Namaste Engineer · Spark Digital Architecture
            </p>
          </div>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                Admin Passcode
              </label>
              <input
                type="password"
                required
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter passcode"
                className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>
            {authError && (
              <p className="text-xs font-medium text-destructive">{authError}</p>
            )}
            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <ShieldCheck className="h-4 w-4" />
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo size={36} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-extrabold">
                  Namaste Engineer Admin
                </span>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                  PRIVATE CONSOLE
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Spark Digital Architecture
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground hover:border-primary/40"
            >
              View Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Live KPI Strip */}
        <div className="mb-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card p-3.5 text-center"
            >
              <div className="font-display text-xl font-extrabold text-primary">
                {s.value}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Global Data Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <Database className="h-4 w-4 text-primary" />
            <span>
              Central Live Data Store — changes reflect immediately across the
              entire website.
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                clearAllData();
                flash("Cleared all sample data. Only your real fed entries will show.");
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
            <CheckCircle2 className="h-4 w-4" />
            <span>{notice}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { id: "engineers", label: `Engineers (${engineers.length})`, icon: Users },
            { id: "jobs", label: `Jobs (${jobs.length})`, icon: Briefcase },
            { id: "projects", label: `Projects (${projects.length})`, icon: FolderGit2 },
            { id: "ambassadors", label: `Ambassadors (${ambassadors.length})`, icon: Crown },
            { id: "hackathons", label: `Hackathons (${hackathons.length})`, icon: Trophy },
            { id: "discussions", label: `Discussions (${discussions.length})`, icon: MessageSquare },
            { id: "teams", label: `Teams (${teams.length})`, icon: UsersRound },
            { id: "backup", label: "JSON Backup / Import", icon: Database },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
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

        {/* Tab Workspace */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Form Panel */}
          <div className="min-w-0 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
            {tab === "engineers" && (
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
                    bio: engBio,
                  });
                  flash(`Added engineer "${engName}".`);
                  setEngName("");
                  setEngCollege("");
                  setEngRole("");
                  setEngBio("");
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">Add Engineer</h2>
                <input
                  type="text"
                  required
                  value={engName}
                  onChange={(e) => setEngName(e.target.value)}
                  placeholder="Full Name"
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
                    placeholder="Skills"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    value={engXp}
                    onChange={(e) => setEngXp(e.target.value)}
                    placeholder="Starting XP"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={engBio}
                  onChange={(e) => setEngBio(e.target.value)}
                  placeholder="Short bio (optional)"
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm"
                />
                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Save Engineer Live
                </button>
              </form>
            )}

            {tab === "jobs" && (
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
                      jobDesc || `Engineering opportunity at ${jobCompany}.`,
                    isBrandFeatured: jobFeatured,
                  });
                  flash(`Published job "${jobTitle}" at ${jobCompany}.`);
                  setJobTitle("");
                  setJobCompany("");
                  setJobLocation("");
                  setJobSalary("");
                  setJobDesc("");
                  setJobFeatured(false);
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">
                  Post Job / Internship
                </h2>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Job Title"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  required
                  value={jobCompany}
                  onChange={(e) => setJobCompany(e.target.value)}
                  placeholder="Company Name"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    placeholder="City / Remote"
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
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={jobFeatured}
                    onChange={(e) => setJobFeatured(e.target.checked)}
                    className="accent-primary"
                  />
                  Highlight with NE official badge
                </label>
                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Publish Job Live
                </button>
              </form>
            )}

            {tab === "projects" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!projTitle.trim() || !projTagline.trim()) return;
                  addProject({
                    title: projTitle,
                    tagline: projTagline,
                    author: projAuthor || "Community Builder",
                    college: projCollege || "Namaste Engineer",
                    category: projCategory,
                    tags: projTags
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                    lookingForTeam: projLooking,
                    repoUrl: projRepo,
                  });
                  flash(`Added project "${projTitle}".`);
                  setProjTitle("");
                  setProjTagline("");
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">Add Project</h2>
                <input
                  type="text"
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="Project Title"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <textarea
                  rows={2}
                  required
                  value={projTagline}
                  onChange={(e) => setProjTagline(e.target.value)}
                  placeholder="Project summary..."
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={projAuthor}
                    onChange={(e) => setProjAuthor(e.target.value)}
                    placeholder="Author Name"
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
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    placeholder="Category"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                  <input
                    type="text"
                    value={projTags}
                    onChange={(e) => setProjTags(e.target.value)}
                    placeholder="Tech Stack"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                </div>
                <input
                  type="url"
                  value={projRepo}
                  onChange={(e) => setProjRepo(e.target.value)}
                  placeholder="Repository URL"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={projLooking}
                    onChange={(e) => setProjLooking(e.target.checked)}
                    className="accent-primary"
                  />
                  Looking for team / contributors
                </label>
                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Publish Project Live
                </button>
              </form>
            )}

            {tab === "ambassadors" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!ambName.trim() || !ambCollege.trim()) return;
                  addAmbassador({
                    name: ambName,
                    college: ambCollege,
                    points: Number(ambPoints) || 100,
                  });
                  flash(`Added Campus Ambassador "${ambName}".`);
                  setAmbName("");
                  setAmbCollege("");
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">
                  Add Campus Ambassador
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

            {tab === "hackathons" && (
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
                    location: hackLocation,
                    tags: ["Engineering", hackMode],
                    description:
                      hackDesc || "Community hackathon on Namaste Engineer.",
                  });
                  flash(`Added hackathon "${hackTitle}".`);
                  setHackTitle("");
                  setHackDesc("");
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">
                  Add Hackathon
                </h2>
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
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={hackStatus}
                    onChange={(e) =>
                      setHackStatus(e.target.value as HackathonItem["status"])
                    }
                    className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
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
                    value={hackDate}
                    onChange={(e) => setHackDate(e.target.value)}
                    placeholder="Date Range"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                  <input
                    type="text"
                    value={hackLocation}
                    onChange={(e) => setHackLocation(e.target.value)}
                    placeholder="Location"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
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

            {tab === "discussions" && (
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
                    tags: discTags
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  });
                  flash("Published discussion thread.");
                  setDiscTitle("");
                  setDiscBody("");
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">
                  Add Discussion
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
                  placeholder="Post body..."
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm"
                />
                <input
                  type="text"
                  value={discTags}
                  onChange={(e) => setDiscTags(e.target.value)}
                  placeholder="Tags (comma separated)"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Publish Discussion Live
                </button>
              </form>
            )}

            {tab === "teams" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!teamName.trim()) return;
                  addTeam({
                    name: teamName,
                    lead: teamLead,
                    college: teamCollege,
                    needed: teamNeeded
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                    stack: teamStack
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                    members: teamMembers,
                  });
                  flash(`Added team "${teamName}".`);
                  setTeamName("");
                  setTeamLead("");
                  setTeamCollege("");
                }}
                className="space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold">Add Team</h2>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Team / Squad Name"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={teamLead}
                    onChange={(e) => setTeamLead(e.target.value)}
                    placeholder="Lead Name"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                  <input
                    type="text"
                    value={teamCollege}
                    onChange={(e) => setTeamCollege(e.target.value)}
                    placeholder="College"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                </div>
                <input
                  type="text"
                  value={teamNeeded}
                  onChange={(e) => setTeamNeeded(e.target.value)}
                  placeholder="Open Roles (comma separated)"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={teamStack}
                    onChange={(e) => setTeamStack(e.target.value)}
                    placeholder="Tech Stack"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                  <input
                    type="text"
                    value={teamMembers}
                    onChange={(e) => setTeamMembers(e.target.value)}
                    placeholder="Members (e.g. 2 / 4)"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Save Team Live
                </button>
              </form>
            )}

            {tab === "backup" && (
              <div className="space-y-4">
                <h2 className="font-display text-lg font-bold">
                  JSON Backup &amp; Bulk Feed
                </h2>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface text-xs font-semibold text-foreground hover:border-primary/40"
                >
                  <Download className="h-4 w-4 text-primary" />
                  Download Current Live Data (JSON)
                </button>

                <form onSubmit={handleImportJson} className="space-y-3 pt-2">
                  <label className="block text-xs font-semibold text-muted-foreground">
                    Paste JSON Data to Import
                  </label>
                  <textarea
                    rows={6}
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    placeholder='{"engineers": [...], "jobs": [...]}'
                    className="w-full rounded-lg border border-input bg-background p-3 font-mono text-xs"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <Upload className="h-4 w-4" />
                    Import JSON Live
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Live Records List */}
          <div className="min-w-0 rounded-2xl border border-border bg-card p-6 lg:col-span-7">
            <h3 className="font-display text-base font-bold text-foreground">
              Manage Live Records
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Every change updates Homepage, Leaderboard, Jobs, Projects, and
              Explore immediately.
            </p>

            <div className="mt-4 space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {tab === "engineers" &&
                (engineers.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No engineers in store.
                  </p>
                ) : (
                  engineers.map((u) => (
                    <div
                      key={u.username}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/u/${u.username}`}
                          className="font-bold text-foreground hover:text-primary"
                        >
                          #{u.rank} {u.name}
                        </Link>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {u.college} · Lv {u.level} · {u.xp.toLocaleString()} XP
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateEngineerXp(u.username, 100)}
                          className="inline-flex h-7 items-center gap-0.5 rounded-md border border-border bg-background px-2 text-[11px] font-semibold hover:border-primary/40"
                          title="Add 100 XP"
                        >
                          <Plus className="h-3 w-3 text-emerald-400" />
                          100
                        </button>
                        <button
                          type="button"
                          onClick={() => updateEngineerXp(u.username, -100)}
                          className="inline-flex h-7 items-center gap-0.5 rounded-md border border-border bg-background px-2 text-[11px] font-semibold hover:border-primary/40"
                          title="Subtract 100 XP"
                        >
                          <Minus className="h-3 w-3 text-amber-400" />
                          100
                        </button>
                        <button
                          type="button"
                          onClick={() => removeEngineer(u.username)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                          title="Delete Engineer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ))}

              {tab === "jobs" &&
                (jobs.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No jobs in store.
                  </p>
                ) : (
                  jobs.map((j) => (
                    <div
                      key={j.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-foreground">
                          {j.title}
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {j.company} · {j.location} · {j.type} · {j.applicants}{" "}
                          applicants
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeJob(j.id)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ))}

              {tab === "projects" &&
                (projects.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No projects in store.
                  </p>
                ) : (
                  projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-foreground">
                          {p.title}
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          by {p.author} · ★ {p.stars} · {p.tags.join(", ")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeProject(p.id)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ))}

              {tab === "ambassadors" &&
                (ambassadors.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No ambassadors in store.
                  </p>
                ) : (
                  ambassadors.map((a) => (
                    <div
                      key={a.username}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-foreground">
                          #{a.rank} {a.name}
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {a.college} · {a.points} PTS
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAmbassador(a.username)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ))}

              {tab === "hackathons" &&
                (hackathons.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No hackathons in store.
                  </p>
                ) : (
                  hackathons.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-foreground">
                          {h.title}
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {h.status} · {h.mode} · {h.prizePool} ·{" "}
                          {h.participants} builders
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeHackathon(h.id)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ))}

              {tab === "discussions" &&
                (discussions.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No discussions in store.
                  </p>
                ) : (
                  discussions.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-foreground">
                          {d.title}
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {d.category} · by {d.author} · ▲ {d.votes}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeDiscussion(d.id)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ))}

              {tab === "teams" &&
                (teams.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No teams in store.
                  </p>
                ) : (
                  teams.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-foreground">
                          {t.name} ({t.members})
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          Lead: {t.lead} · Needs: {t.needed.join(", ")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeTeam(t.id)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                ))}

              {tab === "backup" && (
                <pre className="max-h-[420px] overflow-auto rounded-xl border border-border bg-background p-4 font-mono text-[11px] text-muted-foreground">
                  {JSON.stringify(
                    {
                      engineersCount: engineers.length,
                      jobsCount: jobs.length,
                      projectsCount: projects.length,
                      ambassadorsCount: ambassadors.length,
                      hackathonsCount: hackathons.length,
                      discussionsCount: discussions.length,
                      teamsCount: teams.length,
                    },
                    null,
                    2
                  )}
                </pre>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
