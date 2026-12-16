import type { Metadata, Viewport } from "next";
import { CommunityProvider } from "@/context/CommunityContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Namaste Engineer — The Community for Engineers",
  description:
    "Connect with engineers across India on Namaste Engineer. Share projects, find your team, compete in hackathons, and land your next opportunity — all in one place.",
};

export const viewport: Viewport = {
  themeColor: "#f97316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..900;1,9..40,300..900&family=JetBrains+Mono:wght@400;600&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans">
        <CommunityProvider>{children}</CommunityProvider>
      </body>
    </html>
  );
}
