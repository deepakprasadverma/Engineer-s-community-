"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCommunity } from "@/context/CommunityContext";

export default function SignupPage() {
  const router = useRouter();
  const { addEngineer } = useCommunity();
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState("React, TypeScript, Node.js");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [createdUsername, setCreatedUsername] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    const created = addEngineer({
      name,
      college,
      role: role || "Software Engineer",
      skills: skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      xp: 200,
    });
    setCreatedUsername(created.username);
    setTimeout(() => {
      router.push(`/u/${created.username}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center bg-surface/40 px-4 py-12">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="text-center">
          <Link href="/" className="inline-flex justify-center">
            <BrandLogo size={48} />
          </Link>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-foreground">
            Join Namaste Engineer
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create your free engineering profile — you appear live on the
            leaderboard immediately
          </p>
        </div>

        {createdUsername ? (
          <div className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center text-emerald-300">
            <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
            <p className="mt-2 text-sm font-bold">
              Welcome aboard, {name || "Engineer"}!
            </p>
            <p className="mt-1 text-xs">
              Your profile is live on Namaste Engineer. Redirecting...
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  College / Organization
                </label>
                <input
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="NIT Tiruchirappalli"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Role
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Full Stack Dev"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Top Skills
                  </label>
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="React, Node.js"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu.in"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Create Your Profile
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
