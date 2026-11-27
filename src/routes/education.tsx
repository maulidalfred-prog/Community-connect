import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { education, educationCats } from "@/lib/data";
import { PageHeader } from "@/components/cc/Shell";
import { ListingGrid } from "@/components/cc/Listing";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Community Connect" },
      { name: "description", content: "Learning resources, scholarships and educational opportunities (demo data)." },
      { property: "og:title", content: "Education — Community Connect" },
      { property: "og:description", content: "Learning resources, scholarships and educational opportunities (demo data)." },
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
      <PageHeader icon={BookOpen} title={t("education")} subtitle={t("tagline")} />
      <ListingGrid items={education} cats={educationCats} />
    </>
  );
}
