import type { L } from "./i18n";

export type Listing = {
  id: string;
  title: L;
  desc: L;
  category: string;
  location: L;
  when: L;
};
export type CategoryMap = Record<string, L>;

// All entries below are fictional demonstration data.
export const educationCats: CategoryMap = {
  resources: { en: "Learning resources", sw: "Rasilimali za kujifunza" },
  scholarships: { en: "Scholarships", sw: "Ufadhili wa masomo" },
  programs: { en: "Programs", sw: "Programu" },
};
export const education: Listing[] = [
  { id: "e1", category: "resources", title: { en: "Community Reading Corner (sample)", sw: "Kona ya Kusoma ya Jamii (mfano)" }, desc: { en: "Example of a shared library space with children's books and adult literacy materials.", sw: "Mfano wa maktaba ya pamoja yenye vitabu vya watoto na vya kujifunza kusoma kwa watu wazima." }, location: { en: "Zone A Community Hall", sw: "Ukumbi wa Jamii Kanda A" }, when: { en: "Mon–Sat, 9:00–16:00", sw: "Jum–Jmos, 3:00–10:00" } },
  { id: "e2", category: "programs", title: { en: "Evening English Classes (sample)", sw: "Masomo ya Kiingereza ya Jioni (mfano)" }, desc: { en: "Illustrative beginner and intermediate English sessions for adults.", sw: "Mfano wa masomo ya Kiingereza kwa wanaoanza na wa kati kwa watu wazima." }, location: { en: "Learning Centre 2", sw: "Kituo cha Kujifunza 2" }, when: { en: "Tue & Thu, 17:00–19:00", sw: "Jnne na Alh, 11:00–1:00" } },
  { id: "e3", category: "scholarships", title: { en: "Secondary School Bursary (sample)", sw: "Msaada wa Ada ya Sekondari (mfano)" }, desc: { en: "Fictional example of a bursary covering school fees for secondary students.", sw: "Mfano wa kubuni wa msaada wa ada kwa wanafunzi wa sekondari." }, location: { en: "Education Office", sw: "Ofisi ya Elimu" }, when: { en: "Applications open in January", sw: "Maombi hufunguliwa Januari" } },
  { id: "e4", category: "scholarships", title: { en: "University Access Scholarship (sample)", sw: "Ufadhili wa Chuo Kikuu (mfano)" }, desc: { en: "Example listing showing how university scholarship opportunities could be displayed.", sw: "Mfano unaoonyesha jinsi fursa za ufadhili wa chuo kikuu zingeonyeshwa." }, location: { en: "Online / Education Office", sw: "Mtandaoni / Ofisi ya Elimu" }, when: { en: "Deadline: 30 March", sw: "Mwisho: 30 Machi" } },
  { id: "e5", category: "resources", title: { en: "Offline Learning Tablets (sample)", sw: "Tableti za Kujifunza (mfano)" }, desc: { en: "Sample listing of tablets preloaded with maths and science lessons.", sw: "Mfano wa tableti zenye masomo ya hisabati na sayansi." }, location: { en: "Youth Centre", sw: "Kituo cha Vijana" }, when: { en: "Daily, 10:00–15:00", sw: "Kila siku, 4:00–9:00" } },
  { id: "e6", category: "programs", title: { en: "Early Childhood Play Group (sample)", sw: "Kikundi cha Watoto Wadogo (mfano)" }, desc: { en: "Example play-based learning sessions for children aged 3–5.", sw: "Mfano wa kujifunza kwa michezo kwa watoto wa miaka 3–5." }, location: { en: "Zone C Child-Friendly Space", sw: "Eneo Rafiki kwa Watoto Kanda C" }, when: { en: "Weekdays, 8:00–11:00", sw: "Siku za kazi, 2:00–5:00" } },
];

export const healthCats: CategoryMap = {
  facilities: { en: "Facilities", sw: "Vituo" },
  services: { en: "Services", sw: "Huduma" },
  notices: { en: "Health notices", sw: "Matangazo ya afya" },
};
export const health: Listing[] = [
  { id: "h1", category: "facilities", title: { en: "Central Health Post (sample)", sw: "Kituo Kikuu cha Afya (mfano)" }, desc: { en: "Example clinic offering general consultations and first aid.", sw: "Mfano wa kliniki inayotoa ushauri wa jumla na huduma ya kwanza." }, location: { en: "Main Road, Zone B", sw: "Barabara Kuu, Kanda B" }, when: { en: "24 hours (example)", sw: "Saa 24 (mfano)" } },
  { id: "h2", category: "services", title: { en: "Child Vaccination Days (sample)", sw: "Siku za Chanjo za Watoto (mfano)" }, desc: { en: "Illustrative routine immunisation sessions for children under 5.", sw: "Mfano wa chanjo za kawaida kwa watoto chini ya miaka 5." }, location: { en: "Central Health Post", sw: "Kituo Kikuu cha Afya" }, when: { en: "Every Wednesday", sw: "Kila Jumatano" } },
  { id: "h3", category: "services", title: { en: "Maternal Health Check-ups (sample)", sw: "Uchunguzi wa Afya ya Mama (mfano)" }, desc: { en: "Example antenatal and postnatal care sessions.", sw: "Mfano wa huduma kabla na baada ya kujifungua." }, location: { en: "Zone A Clinic", sw: "Kliniki Kanda A" }, when: { en: "Mon & Fri, 8:00–13:00", sw: "Jtt na Ijm, 2:00–7:00" } },
  { id: "h4", category: "notices", title: { en: "Handwashing Reminder (sample)", sw: "Kumbusho la Kunawa Mikono (mfano)" }, desc: { en: "Sample notice: wash hands with soap before eating and after using the latrine.", sw: "Tangazo la mfano: nawa mikono kwa sabuni kabla ya kula na baada ya kutumia choo." }, location: { en: "All zones", sw: "Kanda zote" }, when: { en: "Ongoing", sw: "Inaendelea" } },
  { id: "h5", category: "facilities", title: { en: "Mobile Clinic Stop (sample)", sw: "Kliniki Inayotembea (mfano)" }, desc: { en: "Example mobile clinic visiting outer areas.", sw: "Mfano wa kliniki inayotembelea maeneo ya pembeni." }, location: { en: "Zone D Market", sw: "Soko la Kanda D" }, when: { en: "Saturdays, 9:00–14:00", sw: "Jumamosi, 3:00–8:00" } },
  { id: "h6", category: "services", title: { en: "Mental Health Support Group (sample)", sw: "Kikundi cha Afya ya Akili (mfano)" }, desc: { en: "Illustrative peer support circle for stress and wellbeing.", sw: "Mfano wa kikundi cha kusaidiana kuhusu msongo na ustawi." }, location: { en: "Community Hall", sw: "Ukumbi wa Jamii" }, when: { en: "Thursdays, 15:00", sw: "Alhamisi, 9:00" } },
];

export const skillsCats: CategoryMap = {
  vocational: { en: "Vocational", sw: "Ufundi" },
  mentorship: { en: "Mentorship", sw: "Ushauri" },
  digital: { en: "Digital skills", sw: "Ujuzi wa kidijitali" },
};
export const skills: Listing[] = [
  { id: "s1", category: "vocational", title: { en: "Tailoring Workshop (sample)", sw: "Warsha ya Ushonaji (mfano)" }, desc: { en: "Example 8-week course in sewing and garment making.", sw: "Mfano wa kozi ya wiki 8 ya kushona nguo." }, location: { en: "Skills Centre", sw: "Kituo cha Ujuzi" }, when: { en: "Mon–Wed, 9:00–12:00", sw: "Jtt–Jtn, 3:00–6:00" } },
  { id: "s2", category: "digital", title: { en: "Computer Basics (sample)", sw: "Misingi ya Kompyuta (mfano)" }, desc: { en: "Illustrative course on typing, email and safe internet use.", sw: "Mfano wa kozi ya kuandika, barua pepe na matumizi salama ya intaneti." }, location: { en: "Youth Centre", sw: "Kituo cha Vijana" }, when: { en: "Saturdays, 10:00–13:00", sw: "Jumamosi, 4:00–7:00" } },
  { id: "s3", category: "mentorship", title: { en: "Young Entrepreneurs Mentoring (sample)", sw: "Ushauri kwa Wajasiriamali Vijana (mfano)" }, desc: { en: "Example programme pairing youth with small business mentors.", sw: "Mfano wa programu inayounganisha vijana na washauri wa biashara." }, location: { en: "Community Hall", sw: "Ukumbi wa Jamii" }, when: { en: "Monthly", sw: "Kila mwezi" } },
  { id: "s4", category: "vocational", title: { en: "Solar Repair Training (sample)", sw: "Mafunzo ya Kutengeneza Sola (mfano)" }, desc: { en: "Sample hands-on training on installing and fixing solar lamps.", sw: "Mfano wa mafunzo ya vitendo ya kufunga na kutengeneza taa za sola." }, location: { en: "Skills Centre", sw: "Kituo cha Ujuzi" }, when: { en: "Starts 1st of each month", sw: "Huanza tarehe 1 kila mwezi" } },
  { id: "s5", category: "digital", title: { en: "Mobile Money & Budgeting (sample)", sw: "Pesa kwa Simu na Bajeti (mfano)" }, desc: { en: "Example financial literacy sessions.", sw: "Mfano wa masomo ya elimu ya fedha." }, location: { en: "Learning Centre 2", sw: "Kituo cha Kujifunza 2" }, when: { en: "Fridays, 14:00", sw: "Ijumaa, 8:00" } },
  { id: "s6", category: "mentorship", title: { en: "Women in Leadership Circle (sample)", sw: "Mduara wa Wanawake Viongozi (mfano)" }, desc: { en: "Illustrative mentoring group for women community leaders.", sw: "Mfano wa kikundi cha ushauri kwa wanawake viongozi." }, location: { en: "Zone A Community Hall", sw: "Ukumbi wa Jamii Kanda A" }, when: { en: "Every other Sunday", sw: "Kila Jumapili ya pili" } },
];

export type WaterStatus = "working" | "low" | "broken";
export type WaterPoint = { id: string; name: L; location: L; status: WaterStatus; hours: L };
export const waterPoints: WaterPoint[] = [
  { id: "w1", name: { en: "Tap Stand A1 (sample)", sw: "Bomba A1 (mfano)" }, location: { en: "Zone A, near school", sw: "Kanda A, karibu na shule" }, status: "working", hours: { en: "6:00–18:00", sw: "12:00–12:00" } },
  { id: "w2", name: { en: "Borehole B2 (sample)", sw: "Kisima B2 (mfano)" }, location: { en: "Zone B market", sw: "Soko la Kanda B" }, status: "low", hours: { en: "6:00–10:00, 16:00–19:00", sw: "12:00–4:00, 10:00–1:00" } },
  { id: "w3", name: { en: "Water Tank C1 (sample)", sw: "Tangi C1 (mfano)" }, location: { en: "Zone C, by clinic", sw: "Kanda C, karibu na kliniki" }, status: "working", hours: { en: "7:00–17:00", sw: "1:00–11:00" } },
  { id: "w4", name: { en: "Hand Pump D3 (sample)", sw: "Pampu D3 (mfano)" }, location: { en: "Zone D, north", sw: "Kanda D, kaskazini" }, status: "broken", hours: { en: "—", sw: "—" } },
  { id: "w5", name: { en: "Tap Stand E2 (sample)", sw: "Bomba E2 (mfano)" }, location: { en: "Zone E, central", sw: "Kanda E, katikati" }, status: "working", hours: { en: "6:00–18:00", sw: "12:00–12:00" } },
];

export const annCats: CategoryMap = {
  general: { en: "General", sw: "Jumla" },
  health: { en: "Health", sw: "Afya" },
  education: { en: "Education", sw: "Elimu" },
  water: { en: "Water", sw: "Maji" },
  events: { en: "Events", sw: "Matukio" },
};
export type Announcement = { id: string; title: string; body: string; category: string; createdAt: string };
export const seedAnnouncements: Announcement[] = [
  { id: "a1", title: "[Demo] Community clean-up day this Saturday", body: "Example announcement: residents are invited to join a clean-up around the market area. Bring gloves if you have them.", category: "events", createdAt: "2026-11-20T08:00:00.000Z" },
  { id: "a2", title: "[Demo] Water schedule change in Zone B", body: "Example announcement: Borehole B2 will open only in the morning and evening while repairs continue.", category: "water", createdAt: "2026-11-22T08:00:00.000Z" },
  { id: "a3", title: "[Demo] School registration week", body: "Example announcement: registration for the next school term takes place at the Education Office.", category: "education", createdAt: "2026-11-24T08:00:00.000Z" },
];
