import type { BillingCycle } from "../lib/catalog";

export interface ComparePair { slug: string; title: string; focus: string; }
export interface BudgetScenario { slug: string; title: string; persona: string; users: number; jobs: number; cycle: BillingCycle; }
export interface GuideMeta { slug: string; publishedDate: string; titleEn: string; titleZh: string; summaryEn: string; summaryZh: string; }

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "yoprint-vs-shopvox", title: "YoPrint vs shopVOX", focus: "Seat-based print shop MIS comparison for small commercial and apparel shops." },
  { slug: "yoprint-vs-corebridge", title: "YoPrint vs CoreBridge", focus: "Base-plus-user pricing vs tiered flat-shop estimating for growing print teams." },
  { slug: "yoprint-vs-ordant", title: "YoPrint vs Ordant", focus: "Mid-market print MIS budgeting: per-seat YoPrint vs 5-user Essential Ordant." },
  { slug: "yoprint-vs-deconetwork", title: "YoPrint vs DecoNetwork", focus: "Apparel shop workflow vs built-in online store bundles for decorators." },
  { slug: "shopvox-vs-corebridge", title: "shopVOX vs CoreBridge", focus: "Wide-format sign and print shop quoting, proofing, and extra-user seat costs." },
  { slug: "shopvox-vs-signtracker", title: "shopVOX vs SignTracker", focus: "Full print MIS seat fees vs flat-shop monthly tiers for sign and wrap teams." },
  { slug: "shopvox-vs-ordant", title: "shopVOX vs Ordant", focus: "Express base+user shop pricing vs 5-user Essential package with 50GB storage." },
  { slug: "corebridge-vs-signtracker", title: "CoreBridge vs SignTracker", focus: "Estimate/order caps vs unlimited-job sign shop plans across team sizes." },
  { slug: "corebridge-vs-ordant", title: "CoreBridge vs Ordant", focus: "Starter multi-user tier vs 5-user print MIS with optional resource modules." },
  { slug: "deconetwork-vs-ordermygear", title: "DecoNetwork vs OrderMyGear", focus: "Monthly decorator suite subscription vs one-time company store licensing." },
  { slug: "deconetwork-vs-inksoft", title: "DecoNetwork vs InkSoft", focus: "Flat monthly garment decorator suite vs OrderMyGear/InkSoft store bundles." },
  { slug: "deconetwork-vs-yoprint", title: "DecoNetwork vs YoPrint", focus: "High-volume store-bundle pricing vs lean shop production seat pricing." },
  { slug: "zakeke-vs-kickflip", title: "Zakeke vs Kickflip", focus: "Annual 2D/3D customizer starter vs flat $59/mo plus sliding order fee." },
  { slug: "zakeke-vs-customily", title: "Zakeke vs Customily", focus: "Percentage-per-order fees vs per-unique-item tiered personalization charges." },
  { slug: "zakeke-vs-pitchprint", title: "Zakeke vs PitchPrint", focus: "Visual 3D/AR commerce fees vs completed-project quotas for print stores." },
  { slug: "kickflip-vs-customily", title: "Kickflip vs Customily", focus: "Percent sales fees plus white-label add-ons vs tiered per-item billing." },
  { slug: "kickflip-vs-pitchprint", title: "Kickflip vs PitchPrint", focus: "Dynamic product builder pricing vs monthly project allowance packs." },
  { slug: "customily-vs-pitchprint", title: "Customily vs PitchPrint", focus: "Per-item personalization charges vs flat order bundles with overage rates." },
  { slug: "customily-vs-lumise", title: "Customily vs Lumise", focus: "Usage-based personalization SaaS vs $45 Shopify app or WooCommerce license." },
  { slug: "pitchprint-vs-lumise", title: "PitchPrint vs Lumise", focus: "Hosted web-to-print order bundles vs lightweight Shopify/WooCommerce editor." },
  { slug: "printful-vs-printify", title: "Printful vs Printify", focus: "In-house fulfillment margins and Growth discount vs multi-provider marketplace Premium." },
  { slug: "printful-vs-lob", title: "Printful vs Lob Print & Mail", focus: "Apparel POD storefront plan vs API-first direct mail postcard subscription." },
  { slug: "printify-vs-lob", title: "Printify vs Lob Print & Mail", focus: "Merch catalog Premium subscription vs Startup direct-mail postage tiers." },
  { slug: "printful-vs-printaura", title: "Printful vs PrintAura", focus: "Growth plan margin discount vs $0/mo pay-per-order apparel fulfillment." },
  { slug: "printify-vs-printaura", title: "Printify vs PrintAura", focus: "70+ provider marketplace pricing vs single-supplier pay-per-order blanks." },
  { slug: "aureuserp-vs-ofbiz", title: "AureusERP vs Apache OFBiz", focus: "Modern MIT ERP stack vs Apache OFBiz enterprise open-source framework." },
  { slug: "fabric-js-vs-svgo", title: "Fabric.js vs SVGO", focus: "Interactive HTML5 canvas editor vs SVG cut-line optimization utility." },
  { slug: "react-pdf-vs-pdfcpu", title: "react-pdf vs pdfcpu", focus: "Programmatic React PDF rendering vs Go CLI/API PDF validation and assembly." },
  { slug: "inventree-vs-grocy", title: "InvenTree vs Grocy", focus: "Engineering-grade parts inventory vs lightweight consumable stock tracking." },
  { slug: "inventree-vs-part-db", title: "InvenTree vs Part-DB", focus: "MIT inventory platform with BOMs vs AGPL-3.0 component stock tracker." },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-home-decorator", title: "Solo Home Decorator", persona: "1-person heat-press or vinyl shop starting with low order volume", users: 1, jobs: 30, cycle: "annual" },
  { slug: "solo-home-decorator-monthly", title: "Solo Home Decorator (Monthly)", persona: "Month-to-month flexibility for a new solo apparel shop", users: 1, jobs: 30, cycle: "monthly" },
  { slug: "two-seat-sign-startup", title: "Two-Seat Sign Startup", persona: "Co-founders running local decals, banners, and vehicle graphics", users: 2, jobs: 50, cycle: "annual" },
  { slug: "two-seat-sign-monthly", title: "Two-Seat Sign Startup (Monthly)", persona: "Two-person sign team testing shop software before annual lock-in", users: 2, jobs: 50, cycle: "monthly" },
  { slug: "three-seat-screen-shop", title: "Three-Seat Screen Print Shop", persona: "Sales rep, artist, and press operator quoting weekly team wear", users: 3, jobs: 90, cycle: "annual" },
  { slug: "four-seat-print-shop", title: "Four-Seat Commercial Print Shop", persona: "Baseline small print shop balancing estimators and production", users: 4, jobs: 150, cycle: "annual" },
  { slug: "four-seat-print-monthly", title: "Four-Seat Print Shop (Monthly)", persona: "Baseline 4-user team comparing monthly non-committed rates", users: 4, jobs: 150, cycle: "monthly" },
  { slug: "five-seat-embroidery-team", title: "Five-Seat Embroidery Team", persona: "Front desk, digitizer, two machine techs, and shop owner", users: 5, jobs: 220, cycle: "annual" },
  { slug: "six-seat-wrap-studio", title: "Six-Seat Wrap & Sign Studio", persona: "Designers, plot operator, and two vinyl installers", users: 6, jobs: 180, cycle: "annual" },
  { slug: "eight-seat-apparel-hub", title: "Eight-Seat Apparel Hub", persona: "Growing screen, DTF, and embroidery decorator adding CSRs", users: 8, jobs: 350, cycle: "annual" },
  { slug: "eight-seat-apparel-monthly", title: "Eight-Seat Apparel Hub (Monthly)", persona: "Seasonal sports uniform surge billed monthly", users: 8, jobs: 350, cycle: "monthly" },
  { slug: "ten-seat-regional-mis", title: "Ten-Seat Regional Print Plant", persona: "Offset and digital commercial plant replacing spreadsheets", users: 10, jobs: 450, cycle: "annual" },
  { slug: "twelve-seat-sign-fabricator", title: "Twelve-Seat Sign Fabricator", persona: "Multi-bay shop with router, wide-format, and field install crews", users: 12, jobs: 500, cycle: "annual" },
  { slug: "fifteen-seat-promo-shop", title: "Fifteen-Seat Promo Decorator", persona: "High-touch promotional products distributor and decorator", users: 15, jobs: 700, cycle: "annual" },
  { slug: "twenty-seat-commercial-plant", title: "Twenty-Seat Commercial Plant", persona: "Production scheduling, prepress, bindery, and account reps", users: 20, jobs: 1200, cycle: "annual" },
  { slug: "twentyfive-seat-multi-store", title: "Twenty-Five-Seat Multi-Store Group", persona: "Two storefronts sharing one estimating and production core", users: 25, jobs: 1600, cycle: "annual" },
  { slug: "thirty-seat-enterprise-print", title: "Thirty-Seat Print Group", persona: "Regional group consolidating CRM, MIS, and fulfillment", users: 30, jobs: 2400, cycle: "annual" },
  { slug: "forty-seat-network-plant", title: "Forty-Seat Print Network", persona: "Large multi-location signage and commercial print operator", users: 40, jobs: 4000, cycle: "annual" },
  { slug: "shopify-pod-launch", title: "Shopify POD Launch Store", persona: "Solo brand running custom shirts and mugs with zero fixed risk", users: 1, jobs: 100, cycle: "annual" },
  { slug: "shopify-pod-growth", title: "Shopify POD Growth Brand", persona: "Two-person e-commerce team crossing 500 monthly custom orders", users: 2, jobs: 500, cycle: "annual" },
  { slug: "w2p-customizer-store", title: "Web-to-Print Customizer Store", persona: "Small catalog team offering live 2D/3D product previews", users: 3, jobs: 250, cycle: "annual" },
  { slug: "w2p-agency-high-volume", title: "Web-to-Print Agency (High Volume)", persona: "Agency managing 750+ completed print-ready customer orders/mo", users: 6, jobs: 750, cycle: "monthly" },
  { slug: "direct-mail-api-team", title: "Direct Mail API Team", persona: "Marketing ops team automating postcards and letters via API", users: 3, jobs: 5000, cycle: "annual" },
  { slug: "oss-self-hosted-shop", title: "Self-Hosted Open-Source Shop", persona: "Technical shop pairing free SPDX repos with local hardware", users: 5, jobs: 200, cycle: "annual" },
];

export const GUIDES: GuideMeta[] = [
  { slug: "print-shop-mis-and-sign-pricing-2026", publishedDate: "2026-12-25", titleEn: "2026 Print Shop MIS, Apparel & Sign Software Pricing Guide", titleZh: "2026 印刷车间 MIS、服饰定制与标牌软件定价指南", summaryEn: "Compare seat-based YoPrint and shopVOX fees against flat-shop CoreBridge, SignTracker, DecoNetwork, and Ordant tiers across 1–25 users.", summaryZh: "按 1 至 25 个席位对比 YoPrint、shopVOX 的席位计费与 CoreBridge、SignTracker、DecoNetwork、Ordant 的整店固定档价格。" },
  { slug: "web-to-print-customizer-fees-2026", publishedDate: "2026-12-25", titleEn: "Web-to-Print & Product Customizer Fee Comparison (2026)", titleZh: "2026 在线定制打印与商品编辑器费用对比", summaryEn: "Break down Zakeke, Kickflip, Customily, PitchPrint, and Lumise base fees, percentage charges, order caps, and per-item overages.", summaryZh: "拆解 Zakeke、Kickflip、Customily、PitchPrint 与 Lumise 的基础月费、成交抽成、订单配额与超额计费。" },
  { slug: "pod-and-direct-mail-print-pricing-2026", publishedDate: "2026-12-25", titleEn: "Print-on-Demand & Direct Mail API Pricing Breakdown (2026)", titleZh: "2026 按需打印（POD）与直邮接口价格拆解", summaryEn: "Evaluate Printful Growth, Printify Premium, OrderMyGear one-time stores, PrintAura pay-per-order, and Lob postcard postage tiers.", summaryZh: "对比 Printful Growth、Printify Premium、OrderMyGear 一次性网店许可、PrintAura 零月费代发及 Lob 明信片邮资阶梯。" },
  { slug: "open-source-print-cad-pdf-and-erp-audit-2026", publishedDate: "2026-12-25", titleEn: "2026 Open-Source Print, CAD, PDF & Shop ERP License Audit", titleZh: "2026 开源印刷、CAD、PDF 与车间 ERP 许可证核查", summaryEn: "Audit 16 active clean-SPDX GitHub repositories totaling 199,263 stars alongside 4 excluded repos lacking unambiguous SPDX licenses.", summaryZh: "核查 16 个活跃且 SPDX 许可证清晰的 GitHub 仓库（合计 199,263 星标），并列明 4 个因许可不明确而排除的热门项目。" },
];
