import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Megaphone, Bookmark, AlertTriangle, Droplets } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { annCats, waterPoints } from "@/lib/data";
import { useAnnouncements, useSaved, useWaterReports } from "@/lib/store";
import { navItems } from "@/components/cc/Shell";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Community Connect — Dashboard" },
      { name: "description", content: "Find education, healthcare, water, training and announcements for your community (demonstration app)." },
      { property: "og:title", content: "Community Connect" },
      { property: "og:description", content: "Information, services and opportunities for refugee communities (demo)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, tr } = useI18n();
  const [anns] = useAnnouncements();
  const [saved] = useSaved();
  const [reports] = useWaterReports();
  const latest = [...anns].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  const stats = [
    { icon: Megaphone, label: t("announcements"), value: anns.length },
    { icon: Bookmark, label: t("savedItems"), value: saved.length },
    { icon: AlertTriangle, label: t("openReports"), value: reports.filter((r) => !r.resolved).length },
    { icon: Droplets, label: t("waterPoints"), value: waterPoints.length },
  ];
  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-primary-foreground shadow-xl sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">{t("welcome")}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">{t("appName")}</h1>
        <p className="mt-3 max-w-xl text-lg text-primary-foreground/85">{t("tagline")}</p>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl border bg-card p-5 shadow-sm">
            <Icon className="h-5 w-5 text-accent" />
            <p className="mt-3 text-3xl font-bold text-primary">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-primary">{t("explore")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {navItems.filter((n) => n.to !== "/" && n.to !== "/admin").map(({ to, key, icon: Icon }) => (
            <Link key={to} to={to} className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Icon className="h-5 w-5" /></span>
              <span className="flex items-center justify-between font-semibold text-primary">{t(key)}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-primary">{t("latest")}</h2>
          <Link to="/announcements" className="text-sm font-semibold text-accent hover:underline">{t("viewAll")}</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {latest.map((a) => {
            const c = annCats[a.category];
            return (
              <article key={a.id} className="rounded-2xl border bg-card p-5 shadow-sm">
                {c && <Badge className="mb-2 bg-accent/15 text-accent hover:bg-accent/15">{tr(c)}</Badge>}
                <h3 className="font-semibold text-primary">{a.title}</h3>
                <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{a.body}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
