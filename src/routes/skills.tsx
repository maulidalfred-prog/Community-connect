import { createFileRoute } from "@tanstack/react-router";
import { Wrench } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { skills, skillsCats } from "@/lib/data";
import { PageHeader } from "@/components/cc/Shell";
import { ListingGrid } from "@/components/cc/Listing";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills & Training — Community Connect" },
      { name: "description", content: "Vocational training, mentorship and skills development (demo data)." },
      { property: "og:title", content: "Skills & Training — Community Connect" },
      { property: "og:description", content: "Vocational training, mentorship and skills development (demo data)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader icon={Wrench} title={t("skills")} subtitle={t("tagline")} />
      <ListingGrid items={skills} cats={skillsCats} />
    </>
  );
}
