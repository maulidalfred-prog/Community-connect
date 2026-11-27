import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Megaphone, Calendar } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { annCats } from "@/lib/data";
import { useAnnouncements } from "@/lib/store";
import { PageHeader } from "@/components/cc/Shell";
import { FilterBar } from "@/components/cc/Listing";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/announcements")({
  head: () => ({
    meta: [
      { title: "Announcements — Community Connect" },
      { name: "description", content: "Community announcements (demo data)." },
      { property: "og:title", content: "Announcements — Community Connect" },
      { property: "og:description", content: "Community announcements (demo data)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Announcements,
});

function Announcements() {
  const { t, tr } = useI18n();
  const [anns] = useAnnouncements();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return [...anns].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter((a) => (cat === "all" || a.category === cat) && (!s || `${a.title} ${a.body}`.toLowerCase().includes(s)));
  }, [anns, q, cat]);
  return (
    <>
      <PageHeader icon={Megaphone} title={t("announcements")} subtitle={t("tagline")} />
      <FilterBar q={q} setQ={setQ} cat={cat} setCat={setCat} cats={annCats} />
      {list.length === 0 ? <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">{t("noResults")}</p> : (
        <div className="space-y-4">
          {list.map((a) => {
            const c = annCats[a.category];
            return (
              <article key={a.id} className="rounded-2xl border-l-4 border-l-accent border bg-card p-6 shadow-sm">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  {c && <Badge className="bg-accent/15 text-accent hover:bg-accent/15">{tr(c)}</Badge>}
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{t("posted")} {new Date(a.createdAt).toLocaleDateString()}</span>
                </div>
                <h2 className="text-lg font-semibold text-primary">{a.title}</h2>
                <p className="mt-1 whitespace-pre-line text-muted-foreground">{a.body}</p>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
