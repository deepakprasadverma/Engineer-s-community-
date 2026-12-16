import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Control Portal — Namaste Engineer",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
