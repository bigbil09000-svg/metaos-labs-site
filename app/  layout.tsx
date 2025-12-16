import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "METAOS LABS — The AI-First Operating System",
  description:
    "METAOS LABS is building an AI-first operating system where conversation replaces apps and intelligence lives at the core."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-grid">
        {children}
      </body>
    </html>
  );
}