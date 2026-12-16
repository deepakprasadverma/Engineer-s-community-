"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Heart, MapPin, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCommunity } from "@/context/CommunityContext";

const VALUES = [
  {
    title: "Opportunity First",
    description:
      "Every student deserves direct access to real engineering jobs, internships, and recruiters regardless of college tier.",
    icon: Briefcase,
  },
  {
    title: "Community Driven",
    description:
      "Built by student builders and campus ambassadors who show up to review code, share notes, and form hackathon squads.",
    icon: Users,
  },
  {
    title: "Made for India",
    description:
      "Tailored to Indian engineering campuses, off-campus hiring cycles, and local hackathon ecosystems.",
    icon: MapPin,
  },
  {
    title: "Always Free",
    description:
      "Core profiles, project showcases, discussions, AI roadmaps, and job applications remain free for engineers.",
    icon: Heart,
  },
];

export default function AboutPage() {
  const { stats } = useCommunity();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-semibold text-primary">
            About Namaste Engineer
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Empowering India&apos;s next generation of engineers
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Namaste Engineer brings together engineering students, builders,
            campus ambassadors, and hiring teams in one focused community —
            designed by Spark Digital Architecture.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-foreground">
                  {val.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-muted/30 p-8">
          <div className="grid grid-cols-3 gap-6 text-center sm:grid-cols-5">
            {stats.slice(0, 5).map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-extrabold text-primary">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/signup"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Join Namaste Engineer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
