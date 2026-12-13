"use client";

import React, { useMemo, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BrandLogo } from "@/components/BrandLogo";
import { LATEST_OPPORTUNITIES, JobOpportunity } from "@/data/community";

const JOB_TYPES = [
  "All Types",
  "Full Time",
  "Part Time",
  "Contract",
  "Internship",
  "REMOTE",
] as const;

export default function JobsPage() {
  const [selectedType, setSelectedType] =
    useState<(typeof JOB_TYPES)[number]>("All Types");
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({});
  const [selectedJob, setSelectedJob] = useState<JobOpportunity | null>(
    LATEST_OPPORTUNITIES[0]
  );

  const filteredJobs = useMemo(() => {
    return LATEST_OPPORTUNITIES.filter((job) => {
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
  }, [selectedType, search, locationFilter]);

  const handleApply = (id: string) => {
    setAppliedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <AppShell
      title="Jobs & Internships"
      subtitle={`${LATEST_OPPORTUNITIES.length} open positions tailored for engineering students and early-career builders across India.`}
    >
      {/* Search & Location Filter */}
      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search role, company, or skill (e.g. Python, Backend)..."
            className="h-11 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none"
          />
        </div>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            placeholder="Filter by city (Noida, Bengaluru, Remote)..."
            className="h-11 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Type Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {JOB_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setSelectedType(type)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedType === type
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {type === "REMOTE" ? "Remote" : type}
          </button>
        ))}
      </div>

      {/* Master-Detail Split */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="min-w-0 space-y-3 lg:col-span-7">
          {filteredJobs.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              No matching positions found. Try clearing your filters.
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              return (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => setSelectedJob(job)}
                  className={`w-full text-left flex items-center justify-between gap-4 rounded-xl border p-4 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-glow-sm"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    {job.isHelloEngineers ? (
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
                        ? "shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-foreground"
                        : "shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700"
                    }
                  >
                    {job.type}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Job Detail Pane */}
        <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-24">
          {selectedJob && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-3.5">
                {selectedJob.isHelloEngineers ? (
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
                {appliedIds[selectedJob.id] ? (
                  <div className="flex h-11 items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Application Submitted
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleApply(selectedJob.id)}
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
    </AppShell>
  );
}
