import Link from "next/link";
import { LayoutDashboard, Sparkles, UserSquare2, WalletCards } from "lucide-react";
import { UserActions } from "@/components/user-actions";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/features", label: "Features", icon: Sparkles },
  { href: "/dashboard/users", label: "Users", icon: UserSquare2 },
  { href: "/dashboard/subscription", label: "Subscription", icon: WalletCards },
  { href: "/dashboard/payments", label: "Payments", icon: WalletCards },
];

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl gap-6 px-6 py-8">
        <aside className="hidden w-56 shrink-0 flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 lg:flex">
          <div>
            <Link href="/" className="text-lg font-semibold text-white">
              SaaS Starter
            </Link>
            <p className="mt-1 text-xs text-slate-400">Dashboard</p>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-200 transition hover:bg-white/10"
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto">
            <UserActions compact />
          </div>
        </aside>
        <div className="flex-1">
          <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-900/60 px-5 py-4 lg:hidden">
            <Link href="/" className="text-sm font-semibold text-white">
              SaaS Starter
            </Link>
            <UserActions compact />
          </div>
          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
