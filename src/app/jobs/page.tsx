"use client";

import React, { useMemo, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  MapPin,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BrandLogo } from "@/components/BrandLogo";
import { useCommunity } from "@/context/CommunityContext";
import { JobOpportunity } from "@/data/community";

const JOB_TYPES = [
  "All Types",
  "Full Time",
  "Part Time",
  "Contract",
  "Internship",
  "REMOTE",
] as const;

export default function JobsPage() {
  const { jobs, addJob, applyToJob, appliedJobIds } = useCommunity();
  const [selectedType, setSelectedType] =
    useState<(typeof JOB_TYPES)[number]>("All Types");
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState<JobOpportunity["type"]>("Full Time");
  const [salary, setSalary] = useState("");
  const [skills, setSkills] = useState("React, TypeScript");
  const [description, setDescription] = useState("");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const typeMatch =
        selectedType === "All Types" || job.type === selectedType;
      const queryMatch =
        !search.trim() ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const locMatch =
        !locationFilter.trim() ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase());
      return typeMatch && queryMatch && locMatch;
    });
  }, [jobs, selectedType, search, locationFilter]);

  const selectedJob =
    filteredJobs.find((j) => j.id === selectedJobId) ?? filteredJobs[0] ?? null;

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !company.trim()) return;
    const created = addJob({
      title,
      company,
      location,
      type,
      salary,
      skills: skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      description: description || `Engineering opening at ${company}.`,
    });
    setSelectedJobId(created.id);
    setTitle("");
    setCompany("");
    setLocation("");
    setSalary("");
    setDescription("");
    setShowPostModal(false);
  };

  return (
    <AppShell
      title="Jobs & Internships"
      subtitle={`${jobs.length} live open positions tailored for engineers and builders across India.`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="grid flex-1 gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search role, company, or skill (e.g. Go, React)..."
              className="h-11 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Filter by city (Bengaluru, Pune, Remote)..."
              className="h-11 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Post a Job
        </button>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {JOB_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedType(t)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedType === t
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "REMOTE" ? "Remote" : t}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-3 lg:col-span-7">
          {filteredJobs.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              No matching positions found. Post a real opportunity or clear
              filters.
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              return (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => setSelectedJobId(job.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-glow-sm"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    {job.isBrandFeatured ? (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background">
                        <BrandLogo size={34} />
                      </div>
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-sm font-bold text-muted-foreground">
                        {job.monogram}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-foreground">
                        {job.title}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {job.company} · {job.location}
                      </p>
                      <p className="mt-1 text-xs font-medium text-foreground">
                        {job.salary} ·{" "}
                        <span className="text-muted-foreground">
                          {job.posted}
                        </span>
                      </p>
                    </div>
                  </div>

                  <span
                    className={
                      job.type === "REMOTE"
                        ? "shrink-0 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-foreground"
                        : "shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400"
                    }
                  >
                    {job.type}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
          {selectedJob && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-3.5">
                {selectedJob.isBrandFeatured ? (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background">
                    <BrandLogo size={38} />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-base font-bold text-muted-foreground">
                    {selectedJob.monogram}
                  </div>
                )}
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {selectedJob.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {selectedJob.company}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface/60 p-3.5 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{selectedJob.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="h-3.5 w-3.5 text-primary" />
                  <span>{selectedJob.type}</span>
                </div>
                <div className="font-semibold text-foreground">
                  {selectedJob.salary}
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  <span>{selectedJob.applicants} applicants</span>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  About the role
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {selectedJob.description}
                </p>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Key Skills
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedJob.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                {appliedJobIds[selectedJob.id] ? (
                  <div className="flex h-11 items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-sm font-semibold text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Application Submitted
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => applyToJob(selectedJob.id)}
                    className="h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {showPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-foreground">
                Post a New Opportunity
              </h3>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handlePostJob} className="mt-4 space-y-3.5">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Role Title (e.g. Backend Engineer)"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company Name"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City / Remote"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <select
                  value={type}
                  onChange={(e) =>
                    setType(e.target.value as JobOpportunity["type"])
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
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="Salary / Stipend"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="Skills (comma separated)"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Job responsibilities and eligibility..."
                className="w-full rounded-lg border border-input bg-background p-3 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="h-10 rounded-lg border border-border px-4 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground"
                >
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
