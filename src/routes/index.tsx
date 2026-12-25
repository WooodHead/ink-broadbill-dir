import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import { loadMessages } from "../lib/i18n";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  loader: async () => ({ m: await loadMessages("en") }),
  head: ({ loaderData }) => buildNoImageSeoHead({
    origin: PROD_ORIGIN, pathname: "/", locale: "en",
    title: loaderData?.m?.metaTitle || "InkBroadbill · 2026 Print, Sign & Web-to-Print Pricing Index",
    description: loaderData?.m?.metaDesc || "Compare verified 2026 print shop MIS, screen printing, embroidery, sign shop, web-to-print, and POD pricing plus clean-SPDX open-source repos.",
  }),
  component: () => { const { m } = Route.useLoaderData(); return <SiteShell locale="en" barePath="/" m={m}><DirectoryView locale="en" m={m} /></SiteShell>; },
});
