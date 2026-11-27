import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "sw";
export type L = { en: string; sw: string };

const dict = {
  appName: { en: "Community Connect", sw: "Community Connect" },
  tagline: { en: "Information, services and opportunities for our community", sw: "Taarifa, huduma na fursa kwa jamii yetu" },
  home: { en: "Dashboard", sw: "Dashibodi" },
  education: { en: "Education", sw: "Elimu" },
  healthcare: { en: "Healthcare", sw: "Afya" },
  water: { en: "Water Access", sw: "Upatikanaji wa Maji" },
  skills: { en: "Skills & Training", sw: "Ujuzi na Mafunzo" },
  announcements: { en: "Announcements", sw: "Matangazo" },
  admin: { en: "Admin", sw: "Msimamizi" },
  demoBanner: { en: "Demonstration app: all listings are sample data, not real services. Always confirm with official sources.", sw: "Programu ya majaribio: taarifa zote ni mfano, si huduma halisi. Thibitisha kila mara na vyanzo rasmi." },
  demo: { en: "Demo data", sw: "Data ya mfano" },
  search: { en: "Search…", sw: "Tafuta…" },
  all: { en: "All", sw: "Zote" },
  details: { en: "Details", sw: "Maelezo" },
  save: { en: "Save", sw: "Hifadhi" },
  saved: { en: "Saved", sw: "Imehifadhiwa" },
  noResults: { en: "No results match your search.", sw: "Hakuna matokeo yanayolingana." },
  location: { en: "Location", sw: "Mahali" },
  schedule: { en: "When", sw: "Lini" },
  close: { en: "Close", sw: "Funga" },
  open: { en: "Open", sw: "Wazi" },
  welcome: { en: "Welcome", sw: "Karibu" },
  explore: { en: "Explore", sw: "Gundua" },
  latest: { en: "Latest announcements", sw: "Matangazo ya hivi karibuni" },
  viewAll: { en: "View all", sw: "Tazama yote" },
  savedItems: { en: "Saved items", sw: "Vilivyohifadhiwa" },
  openReports: { en: "Open water reports", sw: "Ripoti za maji zilizo wazi" },
  waterPoints: { en: "Water points", sw: "Vituo vya maji" },
  status: { en: "Status", sw: "Hali" },
  working: { en: "Working", sw: "Inafanya kazi" },
  low: { en: "Low supply", sw: "Maji kidogo" },
  broken: { en: "Not working", sw: "Haifanyi kazi" },
  hours: { en: "Hours", sw: "Saa" },
  reportTitle: { en: "Report a water shortage", sw: "Ripoti upungufu wa maji" },
  reportHint: { en: "Do not include names, phone numbers or ID numbers.", sw: "Usiweke majina, namba za simu au namba za vitambulisho." },
  waterPoint: { en: "Water point", sw: "Kituo cha maji" },
  issue: { en: "Problem", sw: "Tatizo" },
  issue_none: { en: "No water", sw: "Hakuna maji" },
  issue_low: { en: "Low pressure / little water", sw: "Maji kidogo" },
  issue_broken: { en: "Broken tap or pump", sw: "Bomba au pampu imeharibika" },
  issue_dirty: { en: "Dirty water", sw: "Maji machafu" },
  description: { en: "Description", sw: "Maelezo" },
  submit: { en: "Submit report", sw: "Tuma ripoti" },
  reportThanks: { en: "Thank you. Your report has been saved (demo only).", sw: "Asante. Ripoti yako imehifadhiwa (majaribio tu)." },
  myReports: { en: "Submitted reports (this device)", sw: "Ripoti zilizotumwa (kifaa hiki)" },
  markResolved: { en: "Mark resolved", sw: "Imetatuliwa" },
  resolved: { en: "Resolved", sw: "Imetatuliwa" },
  delete: { en: "Delete", sw: "Futa" },
  noReports: { en: "No reports yet.", sw: "Bado hakuna ripoti." },
  choose: { en: "Choose…", sw: "Chagua…" },
  newAnn: { en: "New announcement", sw: "Tangazo jipya" },
  editAnn: { en: "Edit announcement", sw: "Hariri tangazo" },
  edit: { en: "Edit", sw: "Hariri" },
  title: { en: "Title", sw: "Kichwa" },
  body: { en: "Message", sw: "Ujumbe" },
  category: { en: "Category", sw: "Aina" },
  cancel: { en: "Cancel", sw: "Ghairi" },
  saveChanges: { en: "Save", sw: "Hifadhi" },
  annCreated: { en: "Announcement published.", sw: "Tangazo limechapishwa." },
  annUpdated: { en: "Announcement updated.", sw: "Tangazo limesasishwa." },
  annDeleted: { en: "Announcement deleted.", sw: "Tangazo limefutwa." },
  confirmDelete: { en: "Delete this announcement?", sw: "Futa tangazo hili?" },
  adminNote: { en: "Demo admin area. Changes are stored only in this browser. A real deployment would require secure sign-in.", sw: "Eneo la msimamizi la majaribio. Mabadiliko yanahifadhiwa kwenye kivinjari hiki tu." },
  resetDemo: { en: "Reset demo data", sw: "Rudisha data ya mfano" },
  resetDone: { en: "Demo data restored.", sw: "Data ya mfano imerudishwa." },
  manage: { en: "Manage announcements", sw: "Simamia matangazo" },
  posted: { en: "Posted", sw: "Imechapishwa" },
  language: { en: "Language", sw: "Lugha" },
  errTitle: { en: "Title must be 3–120 characters.", sw: "Kichwa kiwe herufi 3–120." },
  errBody: { en: "Message must be 10–1000 characters.", sw: "Ujumbe uwe herufi 10–1000." },
  errRequired: { en: "Please choose an option.", sw: "Tafadhali chagua." },
  errDesc: { en: "Description must be 10–500 characters.", sw: "Maelezo yawe herufi 10–500." },
  errPersonal: { en: "Please remove phone numbers or ID numbers.", sw: "Tafadhali ondoa namba za simu au vitambulisho." },
  footer: { en: "Community Connect — demonstration project. Listings are fictional examples.", sw: "Community Connect — mradi wa majaribio. Taarifa ni mifano ya kubuni." },
} satisfies Record<string, L>;

export type Key = keyof typeof dict;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; tr: (v: L) => string };
const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const s = localStorage.getItem("cc-lang");
    if (s === "en" || s === "sw") setLangState(s);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("cc-lang", l);
  };
  const value: Ctx = { lang, setLang, t: (k) => dict[k][lang], tr: (v) => v[lang] };
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const c = useContext(I18nCtx);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}
