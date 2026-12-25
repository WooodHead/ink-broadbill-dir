import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";
export function catLabel(cat: CategoryId, m: Messages): string {
  switch (cat) {
    case "print-mis": return m.catMis;
    case "screen-embroidery": return m.catScreen;
    case "sign-wideformat": return m.catSign;
    case "web-to-print": return m.catW2p;
    case "pod-fulfillment": return m.catPod;
  }
}
export function modelLabel(model: PricingModel, m: Messages): string {
  switch (model) {
    case "commercial": return m.modelCommercial;
    case "freemium": return m.modelFreemium;
    case "oss": return m.modelOss;
    case "quote": return m.modelQuote;
  }
}
export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return m.modelOss;
  if (!rate) return m.unitQuote;
  if (rate.unit === "per_user") return m.unitPerUser;
  if (rate.unit === "base_plus_user") return m.unitBasePlusUser;
  return m.unitFlatTier;
}
