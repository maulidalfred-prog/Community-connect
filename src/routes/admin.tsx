import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Shield, Plus, Pencil, Trash2, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { annCats, seedAnnouncements, type Announcement } from "@/lib/data";
import { containsPersonalNumber, newId, useAnnouncements } from "@/lib/store";
import { PageHeader } from "@/components/cc/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Community Connect" },
      { name: "description", content: "Demo admin area to manage announcements." },
      { property: "og:title", content: "Admin — Community Connect" },
      { property: "og:description", content: "Demo admin area to manage announcements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

const empty = { title: "", body: "", category: "general" };

function Admin() {
  const { t, tr } = useI18n();
  const [anns, setAnns] = useAnnouncements();
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<string | null>(null);

  const schema = z.object({
    title: z.string().trim().min(3, t("errTitle")).max(120, t("errTitle")),
    body: z.string().trim().min(10, t("errBody")).max(1000, t("errBody")).refine((s) => !containsPersonalNumber(s), t("errPersonal")),
    category: z.string().min(1, t("errRequired")),
  });

  const startNew = () => { setEditing(null); setForm(empty); setErrors({}); setOpen(true); };
  const startEdit = (a: Announcement) => { setEditing(a); setForm({ title: a.title, body: a.body, category: a.category }); setErrors({}); setOpen(true); };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    if (editing) {
      setAnns((l) => l.map((a) => (a.id === editing.id ? { ...a, ...r.data } : a)));
      toast.success(t("annUpdated"));
    } else {
      setAnns((l) => [{ id: newId(), ...r.data, createdAt: new Date().toISOString() }, ...l]);
      toast.success(t("annCreated"));
    }
    setOpen(false);
  };

  const sorted = [...anns].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <>
      <PageHeader icon={Shield} title={t("manage")} subtitle={t("adminNote")} />
      <div className="mb-6 flex flex-wrap gap-2">
        <Button onClick={startNew}><Plus />{t("newAnn")}</Button>
        <Button variant="outline" onClick={() => { setAnns(() => seedAnnouncements); toast.success(t("resetDone")); }}><RotateCcw />{t("resetDemo")}</Button>
      </div>
      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        {sorted.length === 0 ? <p className="p-10 text-center text-muted-foreground">{t("noResults")}</p> : (
          <ul className="divide-y">
            {sorted.map((a) => {
              const c = annCats[a.category];
              return (
                <li key={a.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-primary">{a.title}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      {c && <Badge variant="outline">{tr(c)}</Badge>}
                      {new Date(a.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button size="sm" variant="outline" onClick={() => startEdit(a)} aria-label={`${t("edit")} ${a.title}`}><Pencil /><span className="hidden sm:inline">{t("edit")}</span></Button>
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setToDelete(a.id)} aria-label={`${t("delete")} ${a.title}`}><Trash2 /><span className="hidden sm:inline">{t("delete")}</span></Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form onSubmit={save} noValidate className="space-y-4">
            <DialogHeader><DialogTitle>{editing ? t("editAnn") : t("newAnn")}</DialogTitle></DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="a-title">{t("title")}</Label>
              <Input id="a-title" maxLength={120} value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              {errors["title"] && <p className="text-sm text-destructive">{errors["title"]}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="a-cat">{t("category")}</Label>
              <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                <SelectTrigger id="a-cat"><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(annCats).map(([k, v]) => <SelectItem key={k} value={k}>{tr(v)}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="a-body">{t("body")}</Label>
              <Textarea id="a-body" rows={5} maxLength={1000} value={form.body} onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))} />
              {errors["body"] && <p className="text-sm text-destructive">{errors["body"]}</p>}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>{t("cancel")}</Button>
              <Button type="submit">{t("saveChanges")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>{t("confirmDelete")}</AlertDialogTitle></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => { setAnns((l) => l.filter((a) => a.id !== toDelete)); setToDelete(null); toast.success(t("annDeleted")); }}>{t("delete")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
