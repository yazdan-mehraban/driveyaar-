import { siteConfig } from "@/lib/env";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    areaServed: { "@type": "City", name: "Tehran" },
    description:
      "بازار آنلاین رزرو مربی رانندگی برای جلسات تمرین یک‌به‌یک در محل مشتری در تهران.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}