import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Droplets, MapPin, Clock, Search, CheckCircle2, Trash2 } from "lucide-react";
import { useI18n, type Key } from "@/lib/i18n";
import { waterPoints, type WaterStatus } from "@/lib/data";
import { containsPersonalNumber, newId, useWaterReports } from "@/lib/store";
import { PageHeader } from "@/components/cc/Shell";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/water")({
  head: () => ({
    meta: [
      { title: "Water Access — Community Connect" },
      { name: "description", content: "Water point information and shortage reporting (demo data)." },
      { property: "og:title", content: "Water Access — Community Connect" },
      { property: "og:description", content: "Water point information and shortage reporting (demo data)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Water,
});

const statusStyle: Record<WaterStatus, string> = {
  working: "bg-accent/15 text-accent",
  low: "bg-warning/20 text-warning-foreground",
  broken: "bg-destructive/15 text-destructive",
};
const issues = ["issue_none", "issue_low", "issue_broken", "issue_dirty"] as const;

function Water() {
  const { t, tr, lang } = useI18n();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | WaterStatus>("all");
  const [reports, setReports] = useWaterReports();
  const [form, setForm] = useState({ pointId: "", issue: "", description: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const schema = z.object({
    pointId: z.string().min(1, t("errRequired")),
    issue: z.string().min(1, t("errRequired")),
    description: z.string().trim().min(10, t("errDesc")).max(500, t("errDesc")).refine((s) => !containsPersonalNumber(s), t("errPersonal")),
  });

  const points = useMemo(() => {
    const s = q.trim().toLowerCase();
    return waterPoints.filter((p) => (status === "all" || p.status === status) && (!s || `${p.name[lang]} ${p.location[lang]}`.toLowerCase().includes(s)));
  }, [q, status, lang]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setReports((p) => [{ id: newId(), ...r.data, createdAt: new Date().toISOString(), resolved: false }, ...p]);
    setForm({ pointId: "", issue: "", description: "" });
    toast.success(t("reportThanks"));
  };

  return (
    <>
      <PageHeader icon={Droplets} title={t("water")} subtitle={t("tagline")} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section>
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative md:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="pl-9" maxLength={100} />
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "working", "low", "broken"] as const).map((s) => (
                <Button key={s} size="sm" variant={status === s ? "default" : "outline"} onClick={() => setStatus(s)} aria-pressed={status === s}>{t(s)}</Button>
              ))}
            </div>
          </div>
          {points.length === 0 ? <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">{t("noResults")}</p> : (
            <div className="grid gap-4 sm:grid-cols-2">
              {points.map((p) => (
                <article key={p.id} className="rounded-2xl border bg-card p-5 shadow-sm">
                  <div className="mb-2 flex flex-wrap gap-2">
                    <Badge className={`${statusStyle[p.status]} hover:opacity-100`}>{t(p.status)}</Badge>
                    <Badge variant="outline" className="text-muted-foreground">{t("demo")}</Badge>
                  </div>
                  <h3 className="font-semibold text-primary">{tr(p.name)}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-accent" />{tr(p.location)}</p>
                  <p className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-accent" />{t("hours")}: {tr(p.hours)}</p>
                  <Button size="sm" variant="outline" className="mt-4" onClick={() => { setForm((f) => ({ ...f, pointId: p.id })); document.getElementById("report")?.scrollIntoView({ behavior: "smooth" }); }}>{t("reportTitle")}</Button>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="space-y-6">
          <form id="report" onSubmit={submit} noValidate className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-bold text-primary">{t("reportTitle")}</h2>
            <p className="text-xs text-muted-foreground">{t("reportHint")}</p>
            <div className="space-y-1.5">
              <Label htmlFor="wp">{t("waterPoint")}</Label>
              <Select value={form.pointId} onValueChange={(v) => setForm((f) => ({ ...f, pointId: v }))}>
                <SelectTrigger id="wp"><SelectValue placeholder={t("choose")} /></SelectTrigger>
                <SelectContent>{waterPoints.map((p) => <SelectItem key={p.id} value={p.id}>{tr(p.name)}</SelectItem>)}</SelectContent>
              </Select>
              {errors["pointId"] && <p className="text-sm text-destructive">{errors["pointId"]}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="issue">{t("issue")}</Label>
              <Select value={form.issue} onValueChange={(v) => setForm((f) => ({ ...f, issue: v }))}>
                <SelectTrigger id="issue"><SelectValue placeholder={t("choose")} /></SelectTrigger>
                <SelectContent>{issues.map((i) => <SelectItem key={i} value={i}>{t(i)}</SelectItem>)}</SelectContent>
              </Select>
              {errors["issue"] && <p className="text-sm text-destructive">{errors["issue"]}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="desc">{t("description")}</Label>
              <Textarea id="desc" maxLength={500} rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              <p className="text-right text-xs text-muted-foreground">{form.description.length}/500</p>
              {errors["description"] && <p className="text-sm text-destructive">{errors["description"]}</p>}
            </div>
            <Button type="submit" className="w-full">{t("submit")}</Button>
          </form>

          <section className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="mb-3 font-bold text-primary">{t("myReports")}</h2>
            {reports.length === 0 ? <p className="text-sm text-muted-foreground">{t("noReports")}</p> : (
              <ul className="space-y-3">
                {reports.map((r) => {
                  const p = waterPoints.find((w) => w.id === r.pointId);
                  return (
                    <li key={r.id} className="rounded-xl bg-muted p-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="min-w-0 truncate font-semibold">{p ? tr(p.name) : "—"}</span>
                        {r.resolved && <Badge className="shrink-0 bg-accent/15 text-accent hover:bg-accent/15">{t("resolved")}</Badge>}
                      </div>
                      <p className="text-muted-foreground">{t(r.issue as Key)} · {new Date(r.createdAt).toLocaleDateString()}</p>
                      <p className="mt-1 break-words">{r.description}</p>
                      <div className="mt-2 flex gap-2">
                        {!r.resolved && <Button size="sm" variant="outline" onClick={() => setReports((l) => l.map((x) => x.id === r.id ? { ...x, resolved: true } : x))}><CheckCircle2 />{t("markResolved")}</Button>}
                        <Button size="sm" variant="ghost" className="text-destructive" onClick={() => { setReports((l) => l.filter((x) => x.id !== r.id)); toast(t("delete") + " ✓"); }}><Trash2 />{t("delete")}</Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
