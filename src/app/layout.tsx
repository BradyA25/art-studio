import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Art Studio Marketplace",
  description: "Discover and support independent artists. Buy original artwork and subscribe to your favorite creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="sticky top-0 z-50 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="container">
            <nav className="flex items-center justify-between h-16">
              <Link href="/" className="text-xl font-semibold tracking-tight">
                Art Studio
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/" className="text-sm hover:text-[var(--accent)] transition-colors">
                  Gallery
                </Link>
                <Link href="/dashboard" className="text-sm hover:text-[var(--accent)] transition-colors">
                  Dashboard
                </Link>
                <Link href="/dashboard" className="btn btn-primary text-xs">
                  Sign In
                </Link>
              </div>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-[var(--border)] py-12 mt-20">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-[var(--muted)]">
                © 2024 Art Studio Marketplace. All rights reserved.
              </p>
              <div className="flex gap-6">
                <Link href="#" className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
                  Terms
                </Link>
                <Link href="#" className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
                  Privacy
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
