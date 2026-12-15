import { ServicePage } from "@/components/ServicePage";
import { serviceHref, services } from "@/data/services";
import { pageMeta } from "@/lib/seo";

const service = services.find((s) => s.slug === "carpentry-building-works")!;

export const metadata = pageMeta(service.metaTitle, service.metaDescription, serviceHref(service.slug));

export default function Page() {
  return <ServicePage service={service} />;
}
