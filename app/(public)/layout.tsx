import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    default: "Home",
    template: "%s | SaaS Starter",
  },
  description: "Launch-ready SaaS starter with authentication and billing.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),_transparent_60%),linear-gradient(120deg,rgba(15,23,42,0.05),transparent_40%),linear-gradient(180deg,#f8fafc,rgba(248,250,252,0.9))] text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          SaaS Starter
        </Link>
        <nav className="flex items-center gap-3">
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 pb-20">{children}</main>
      <footer className="mx-auto w-full max-w-6xl px-6 py-10 text-sm text-muted-foreground">
        Built for fast SaaS launches with secure defaults.
      </footer>
    </div>
  );
}
