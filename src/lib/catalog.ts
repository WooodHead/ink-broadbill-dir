import rawCatalog from "../data/catalog.json";

export type CategoryId = "print-mis" | "screen-embroidery" | "sign-wideformat" | "web-to-print" | "pod-fulfillment";
export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface RateCard {
  unit: "per_user" | "base_plus_user" | "flat_tier";
  planName: string; annualMonthly: number; monthlyRate: number;
  baseFeeAnnual?: number; baseFeeMonthly?: number; includedUsers?: number; freeTier?: boolean;
  note: string; sourceUrl: string; verifiedDate: string;
}
export interface OssInfo { repo: string; license: string; stars: number; pushedAt: string; archived?: boolean; }
export interface PrintTool {
  slug: string; name: string; cat: CategoryId; model: PricingModel;
  desc: string; url: string; pricingUrl: string; rate: RateCard | null; oss?: OssInfo | null;
}
export interface EstimateInputs { users: number; jobs: number; cycle: BillingCycle; }

export const CATEGORIES: CategoryId[] = ["print-mis", "screen-embroidery", "sign-wideformat", "web-to-print", "pod-fulfillment"];
const catalogData = rawCatalog as { verifiedDate: string; items: PrintTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: PrintTool[] = catalogData.items;
export const pricedItems: PrintTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, PrintTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: PrintTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const rate = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  const base = input.cycle === "annual" ? (r.baseFeeAnnual ?? 0) : (r.baseFeeMonthly ?? 0);
  if (r.unit === "per_user") return Math.round(rate * Math.max(1, input.users) * 100) / 100;
  if (r.unit === "base_plus_user") {
    const extra = Math.max(0, input.users - (r.includedUsers ?? 0));
    return Math.round((base + rate * extra) * 100) / 100;
  }
  return Math.round(rate * 100) / 100;
}
export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}
export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items.map((it) => estimateMonthly(it, input)).filter((v): v is number => v !== null && v > 0).sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  return { low: vals[Math.floor(vals.length * 0.2)], high: vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))], sampleCount: vals.length };
}
export function logoPath(slug: string): string { return `/media/items/logos/${slug}.png`; }
export function previewPath(slug: string): string { return `/media/items/previews/${slug}.jpg`; }
