import { createFileRoute } from "@tanstack/react-router";
import { HeartPulse } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { health, healthCats } from "@/lib/data";
import { PageHeader } from "@/components/cc/Shell";
import { ListingGrid } from "@/components/cc/Listing";

export const Route = createFileRoute("/healthcare")({
  head: () => ({
    meta: [
      { title: "Healthcare — Community Connect" },
      { name: "description", content: "Health facilities, services and health notices (demo data)." },
      { property: "og:title", content: "Healthcare — Community Connect" },
      { property: "og:description", content: "Health facilities, services and health notices (demo data)." },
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
      <PageHeader icon={HeartPulse} title={t("healthcare")} subtitle={t("tagline")} />
      <ListingGrid items={health} cats={healthCats} />
    </>
  );
}
