import type { SiteLocale } from "./i18n-prefix-seo";
export interface GuideDoc {
  slug: string; title: string; subtitle?: string; publishedDate: string; disclaimer?: string;
  sections: Array<{ heading: string; paragraphs?: string[]; bullets?: string[]; table?: { headers: string[]; rows: string[][] }; }>;
  faqs?: Array<{ q: string; a: string }>; sources?: Array<{ label: string; url: string }>;
}
const guideLoaders: Record<string, () => Promise<GuideDoc>> = {
  "print-shop-mis-and-sign-pricing-2026:en": () => import("../data/guides/print-shop-mis-and-sign-pricing-2026.en.json").then((m) => m.default as GuideDoc),
  "print-shop-mis-and-sign-pricing-2026:zh": () => import("../data/guides/print-shop-mis-and-sign-pricing-2026.zh.json").then((m) => m.default as GuideDoc),
  "web-to-print-customizer-fees-2026:en": () => import("../data/guides/web-to-print-customizer-fees-2026.en.json").then((m) => m.default as GuideDoc),
  "web-to-print-customizer-fees-2026:zh": () => import("../data/guides/web-to-print-customizer-fees-2026.zh.json").then((m) => m.default as GuideDoc),
  "pod-and-direct-mail-print-pricing-2026:en": () => import("../data/guides/pod-and-direct-mail-print-pricing-2026.en.json").then((m) => m.default as GuideDoc),
  "pod-and-direct-mail-print-pricing-2026:zh": () => import("../data/guides/pod-and-direct-mail-print-pricing-2026.zh.json").then((m) => m.default as GuideDoc),
  "open-source-print-cad-pdf-and-erp-audit-2026:en": () => import("../data/guides/open-source-print-cad-pdf-and-erp-audit-2026.en.json").then((m) => m.default as GuideDoc),
  "open-source-print-cad-pdf-and-erp-audit-2026:zh": () => import("../data/guides/open-source-print-cad-pdf-and-erp-audit-2026.zh.json").then((m) => m.default as GuideDoc),
};
export async function loadGuideDoc(slug: string, locale: SiteLocale): Promise<GuideDoc | null> {
  const isZh = locale === "zh" || locale === "zh-tw";
  const loader = guideLoaders[`${slug}:${isZh ? "zh" : "en"}`] || guideLoaders[`${slug}:en`];
  if (!loader) return null;
  try { return await loader(); } catch { return null; }
}
