import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Authentication, ready",
    description:
      "Credentials-based auth, JWT sessions, password reset flows, and role support out of the box.",
    icon: ShieldCheck,
  },
  {
    title: "Stripe billing",
    description:
      "Subscriptions, one-time payments, and verified webhooks already wired to your database.",
    icon: Wallet,
  },
  {
    title: "Storage that scales",
    description:
      "Signed uploads for S3-compatible storage with progress UI and deletion support.",
    icon: Sparkles,
  },
];

export default function PublicHomePage() {
  return (
    <div className="space-y-20">
      <section className="grid gap-12 pt-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Badge className="w-fit" variant="secondary">
            Production-grade SaaS skeleton
          </Badge>
          <h1 className="text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Ship your next SaaS in days, not months.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            A reusable Next.js App Router starter with authentication, billing,
            uploads, and dashboard scaffolding. Clean structure, secure defaults,
            and easy customization.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="/register">
                Start building <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/login">View demo dashboard</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span>Strict TypeScript</span>
            <span>App Router</span>
            <span>Zod validation</span>
            <span>NextAuth JWT</span>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-white/70 p-6 shadow-xl shadow-slate-200/40 backdrop-blur">
          <div className="space-y-4 rounded-2xl border border-border/80 bg-slate-950 px-6 py-5 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Launch checklist
            </p>
            <ul className="space-y-3 text-sm text-slate-200">
              <li>Secure auth with password reset</li>
              <li>Stripe subscriptions and webhooks</li>
              <li>One-time payments</li>
              <li>S3-compatible uploads</li>
              <li>Ready-to-theme UI system</li>
            </ul>
          </div>
          <div className="mt-6 grid gap-4">
            <div className="rounded-2xl border border-border/70 bg-white p-4">
              <p className="text-xs uppercase text-muted-foreground">Today</p>
              <p className="mt-2 text-2xl font-semibold">$4,120 MRR</p>
              <p className="text-sm text-muted-foreground">Subscription revenue</p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-white p-4">
              <p className="text-xs uppercase text-muted-foreground">Active users</p>
              <p className="mt-2 text-2xl font-semibold">1,284</p>
              <p className="text-sm text-muted-foreground">Verified accounts</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title} className="border-border/80 bg-white/80">
              <CardHeader className="space-y-2">
                <Icon className="size-6 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {feature.description}
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="rounded-3xl border border-border/80 bg-slate-950 px-6 py-10 text-white md:px-10">
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Build fast
            </p>
            <h2 className="text-3xl font-semibold">
              Keep the foundation. Swap the branding.
            </h2>
            <p className="text-slate-300">
              This skeleton is built for reuse. Update the theme, replace the copy,
              and keep the core infrastructure.
            </p>
          </div>
          <div className="flex items-center justify-start md:justify-end">
            <Button asChild size="lg" variant="secondary">
              <Link href="/register">Create your account</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
