import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Last updated: December 2026
        </p>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p>
            By creating an account on Namaste Engineer, you agree to share
            authentic project work, uphold respectful peer discussions, and
            represent your skills and academic affiliation honestly.
          </p>
          <p>
            Spam, automated scraping, or misleading job postings are strictly
            prohibited and may result in account suspension.
          </p>
          <p>
            Questions regarding these terms may be directed to{" "}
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
