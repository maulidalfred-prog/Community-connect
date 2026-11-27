import { useMemo, useState } from "react";
import { Search, MapPin, Clock, Bookmark, BookmarkCheck } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";
import type { CategoryMap, Listing } from "@/lib/data";
import { useSaved } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function FilterBar({ q, setQ, cat, setCat, cats }: { q: string; setQ: (v: string) => void; cat: string; setCat: (v: string) => void; cats: CategoryMap }) {
  const { t, tr } = useI18n();
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
      <div className="relative md:w-80">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="pl-9" maxLength={100} />
      </div>
      <div className="flex flex-wrap gap-2">
        {[["all", null] as const, ...Object.entries(cats)].map(([k, v]) => (
          <Button key={k} size="sm" variant={cat === k ? "default" : "outline"} onClick={() => setCat(k)} aria-pressed={cat === k}>
            {v ? tr(v) : t("all")}
          </Button>
        ))}
      </div>
    </div>
  );
}

export function ListingGrid({ items, cats }: { items: Listing[]; cats: CategoryMap }) {
  const { t, tr, lang } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [active, setActive] = useState<Listing | null>(null);
  const [saved, setSaved] = useSaved();

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => (cat === "all" || i.category === cat) &&
      (!s || [i.title[lang], i.desc[lang], i.location[lang]].some((x) => x.toLowerCase().includes(s))));
  }, [items, q, cat, lang]);

  const toggle = (id: string) => {
    const isSaved = saved.includes(id);
    setSaved((p) => (isSaved ? p.filter((x) => x !== id) : [...p, id]));
    if (!isSaved) toast.success(t("saved"));
  };

  return (
    <>
      <FilterBar q={q} setQ={setQ} cat={cat} setCat={setCat} cats={cats} />
      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">{t("noResults")}</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((i) => {
            const isSaved = saved.includes(i.id);
            const c = cats[i.category];
            return (
              <article key={i.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {c && <Badge className="bg-accent/15 text-accent hover:bg-accent/15">{tr(c)}</Badge>}
                  <Badge variant="outline" className="text-muted-foreground">{t("demo")}</Badge>
                </div>
                <h3 className="text-lg font-semibold text-primary">{tr(i.title)}</h3>
                <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted-foreground">{tr(i.desc)}</p>
                <div className="mt-4 space-y-1 text-sm">
                  <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" />{tr(i.location)}</p>
                  <p className="flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-accent" />{tr(i.when)}</p>
                </div>
                <div className="mt-5 flex gap-2">
                  <Button className="flex-1" onClick={() => setActive(i)}>{t("details")}</Button>
                  <Button variant="outline" onClick={() => toggle(i.id)} aria-pressed={isSaved} aria-label={isSaved ? t("saved") : t("save")}>
                    {isSaved ? <BookmarkCheck className="text-accent" /> : <Bookmark />}
                    <span className="hidden sm:inline">{isSaved ? t("saved") : t("save")}</span>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent>
          {active && (
            <>
              <DialogHeader>
                <DialogTitle className="text-primary">{tr(active.title)}</DialogTitle>
                <DialogDescription>{tr(active.desc)}</DialogDescription>
              </DialogHeader>
              <dl className="space-y-2 text-sm">
                <div><dt className="font-semibold">{t("location")}</dt><dd className="text-muted-foreground">{tr(active.location)}</dd></div>
                <div><dt className="font-semibold">{t("schedule")}</dt><dd className="text-muted-foreground">{tr(active.when)}</dd></div>
              </dl>
              <p className="rounded-lg bg-accent/10 p-3 text-xs">{t("demoBanner")}</p>
              <DialogFooter>
                <Button variant="outline" onClick={() => toggle(active.id)}>{saved.includes(active.id) ? t("saved") : t("save")}</Button>
                <Button onClick={() => setActive(null)}>{t("close")}</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
