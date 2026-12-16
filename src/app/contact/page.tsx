import { Clock, Mail, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contact Namaste Engineer
          </h1>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Questions about partnerships, campus chapters, recruiter accounts,
            or support? Reach out directly.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <Mail className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-bold text-foreground">
              Support Email
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              <a
                href="mailto:support@namasteengineer.in"
                className="font-medium text-primary hover:underline"
              >
                support@namasteengineer.in
              </a>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              <a
                href="mailto:hello@namasteengineer.in"
                className="hover:underline"
              >
                hello@namasteengineer.in
              </a>
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-bold text-foreground">
              Office Hours
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Monday – Friday
            </p>
            <p className="text-xs font-medium text-foreground">
              10:00 AM – 6:00 PM IST
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <MapPin className="h-5 w-5 text-primary" />
            <h2 className="mt-3 text-sm font-bold text-foreground">
              Designed By
            </h2>
            <p className="mt-1 text-xs font-medium text-foreground">
              Spark Digital Architecture
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">India</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
