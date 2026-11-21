import type { Metadata } from "next";
import "./globals.css";
import { TopNav } from "@/components/layout/TopNav";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "SentinelHTB | Market Manipulation Surveillance & Risk Engine",
  description:
    "Institutional market manipulation detection, Sybil botnet visualizer, Hard-to-Borrow risk calculator, and SEC Whistleblower dossier generator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <div className="flex min-h-screen flex-col">
          <TopNav />
          <div className="flex flex-1">
            <Sidebar />
            <main className="flex-1 overflow-x-hidden p-4 md:p-6 bg-transparent terminal-grid">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
