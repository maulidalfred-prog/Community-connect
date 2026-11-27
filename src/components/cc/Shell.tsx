import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BookOpen, HeartPulse, Droplets, Wrench, Megaphone, LayoutDashboard, Shield, Menu, X, Info } from "lucide-react";
import { useI18n, type Key } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const navItems: { to: "/" | "/education" | "/healthcare" | "/water" | "/skills" | "/announcements" | "/admin"; key: Key; icon: typeof BookOpen }[] = [
  { to: "/", key: "home", icon: LayoutDashboard },
  { to: "/education", key: "education", icon: BookOpen },
  { to: "/healthcare", key: "healthcare", icon: HeartPulse },
  { to: "/water", key: "water", icon: Droplets },
  { to: "/skills", key: "skills", icon: Wrench },
  { to: "/announcements", key: "announcements", icon: Megaphone },
  { to: "/admin", key: "admin", icon: Shield },
];

function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t("language")} className="flex shrink-0 rounded-full bg-primary-foreground/10 p-1">
      {(["en", "sw"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${lang === l ? "bg-accent text-accent-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}>
          {l === "en" ? "English" : "Kiswahili"}
        </button>
      ))}
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent font-bold text-accent-foreground">CC</span>
            <span className="truncate text-lg font-bold tracking-tight">{t("appName")}</span>
          </Link>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <Button variant="ghost" size="icon" className="lg:hidden text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        <nav className={`${open ? "block" : "hidden"} border-t border-primary-foreground/10 lg:block`}>
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 lg:flex-row lg:flex-wrap">
            {navItems.map(({ to, key, icon: Icon }) => (
              <li key={to}>
                <Link to={to} onClick={() => setOpen(false)} activeOptions={{ exact: to === "/" }}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground">
                  <Icon className="h-4 w-4" /> {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div className="border-b border-accent/30 bg-accent/10">
        <p className="mx-auto flex max-w-7xl items-start gap-2 px-4 py-2 text-xs text-foreground sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {t("demoBanner")}
        </p>
      </div>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">{children}</main>
      <footer className="bg-primary py-6 text-center text-sm text-primary-foreground/70">{t("footer")}</footer>
    </div>
  );
}

export function PageHeader({ icon: Icon, title, subtitle }: { icon: typeof BookOpen; title: string; subtitle: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg">
        <Icon className="h-7 w-7" />
      </span>
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">{title}</h1>
        <p className="text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}
