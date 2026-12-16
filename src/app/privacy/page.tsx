import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold">Privacy Policy</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Last updated: December 2026
        </p>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p>
            Namaste Engineer respects your privacy and collects only the
            profile, project, and job-application information you explicitly
            choose to share with the engineering community.
          </p>
          <p>
            Your public profile (name, college, skills, projects, and XP) is
            visible to community members and verified recruiters. We never sell
            your personal contact information to third parties.
          </p>
          <p>
            For account deletion or data export requests, write to{" "}
            <a
              href="mailto:support@namasteengineer.in"
              className="text-primary hover:underline"
            >
              support@namasteengineer.in
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
