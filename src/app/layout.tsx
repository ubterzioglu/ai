import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Agent Pricing Aggregator",
  description: "Real-time pricing for AI agents. Compare OpenAI, Anthropic, Gemini, Cursor, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#ededed]">
        <nav className="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold text-white hover:text-blue-400 transition-colors">
              AI Pricing
            </Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/" className="text-neutral-400 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/compare" className="text-neutral-400 hover:text-white transition-colors">
                Compare
              </Link>
              <Link href="/changes" className="text-neutral-400 hover:text-white transition-colors">
                Changes
              </Link>
              <Link href="/admin" className="text-neutral-400 hover:text-white transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-800 py-6 text-center text-xs text-neutral-500">
          <p>Pricing may change. Data sourced from official public pages.</p>
        </footer>
      </body>
    </html>
  );
}
