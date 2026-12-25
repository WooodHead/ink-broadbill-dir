import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { COMPARE_PAIRS, BUDGET_SCENARIOS, GUIDES } from "../src/data/collections";
import { bySlug, estimateMonthly, items, middleRange, pricedItems } from "../src/lib/catalog";
import { buildPrintWorkbook } from "../src/lib/workbook";
import { createApi } from "../src/worker/api";

describe("InkBroadbill catalog and pricing formulas", () => {
  it("loads 165 verified platforms across 5 categories with 30 modeled plans", () => {
    assert.equal(items.length, 165);
    assert.equal(pricedItems.length, 30);
    assert.equal(new Set(items.map((x) => x.cat)).size, 5);
    assert.equal(bySlug.has("printavo"), false);
    assert.equal(bySlug.has("commonsku"), false);
  });

  it("computes base_plus_user pricing (YoPrint and shopVOX)", () => {
    const yp = bySlug.get("yoprint");
    assert.ok(yp);
    assert.equal(estimateMonthly(yp, { users: 1, jobs: 50, cycle: "annual" }), 59);
    assert.equal(estimateMonthly(yp, { users: 4, jobs: 150, cycle: "annual" }), 89);
    assert.equal(estimateMonthly(yp, { users: 4, jobs: 150, cycle: "monthly" }), 99);
    const sv = bySlug.get("shopvox");
    assert.ok(sv);
    assert.equal(estimateMonthly(sv, { users: 1, jobs: 50, cycle: "annual" }), 109);
    assert.equal(estimateMonthly(sv, { users: 4, jobs: 150, cycle: "monthly" }), 196);
  });

  it("computes flat_tier commercial and freemium pricing across billing cycles", () => {
    const zk = bySlug.get("zakeke");
    assert.ok(zk);
    assert.equal(estimateMonthly(zk, { users: 4, jobs: 150, cycle: "annual" }), 59);
    assert.equal(estimateMonthly(zk, { users: 4, jobs: 150, cycle: "monthly" }), 69.5);
    const pf = bySlug.get("printify");
    assert.ok(pf);
    assert.equal(estimateMonthly(pf, { users: 2, jobs: 200, cycle: "annual" }), 24.99);
    assert.equal(estimateMonthly(pf, { users: 2, jobs: 200, cycle: "monthly" }), 39);
    const lb = bySlug.get("lob");
    assert.ok(lb);
    assert.equal(estimateMonthly(lb, { users: 3, jobs: 5000, cycle: "annual" }), 260);
  });

  it("keeps OrderMyGear, InkSoft, and PrintAura as quote rather than monthly tiers", () => {
    for (const slug of ["ordermygear", "inksoft", "printaura"]) {
      const it = bySlug.get(slug);
      assert.ok(it);
      assert.equal(it.model, "quote");
      assert.equal(estimateMonthly(it, { users: 4, jobs: 150, cycle: "annual" }), null);
    }
  });

  it("models 16 clean-SPDX active open-source repos at $0 totaling 199,263 stars", () => {
    const oss = items.filter((x) => x.model === "oss");
    assert.equal(oss.length, 16);
    let totalStars = 0;
    for (const r of oss) {
      assert.equal(estimateMonthly(r, { users: 10, jobs: 400, cycle: "annual" }), 0);
      assert.ok(r.oss && r.oss.license && r.oss.license !== "NOASSERTION" && !r.oss.archived);
      totalStars += r.oss.stars;
    }
    assert.equal(totalStars, 199263);
  });

  it("computes non-empty middle 60% monthly range across 14 paid rate cards", () => {
    const rng = middleRange({ users: 4, jobs: 150, cycle: "annual" });
    assert.equal(rng.sampleCount, 14);
    assert.ok(rng.low > 0 && rng.high >= rng.low);
  });

  it("validates 30 compare pairs, 24 budget scenarios, and 4 guides", () => {
    assert.equal(COMPARE_PAIRS.length, 30);
    assert.equal(BUDGET_SCENARIOS.length, 24);
    assert.equal(GUIDES.length, 4);
    for (const p of COMPARE_PAIRS) {
      const parts = p.slug.split("-vs-");
      assert.equal(parts.length, 2, `bad pair slug: ${p.slug}`);
      assert.ok(bySlug.has(parts[0]) && bySlug.has(parts[1]), `missing slug in ${p.slug}`);
    }
  });

  it("builds valid Pro and Sample Excel workbook ZIP bytes", () => {
    const pro = buildPrintWorkbook({ mode: "pro", inputs: { users: 4, jobs: 150, cycle: "annual" } });
    const sample = buildPrintWorkbook({ mode: "sample", inputs: { users: 4, jobs: 150, cycle: "monthly" } });
    assert.equal(pro[0], 0x50); assert.equal(pro[1], 0x4b);
    assert.ok(pro.length > sample.length);
  });

  it("serves health, blocks cross-origin POST, gates pro export, and allows empty logout", async () => {
    const api = createApi();
    const health = await api.request("https://inkbroadbill.windseed.app/api/health");
    assert.equal(health.status, 200);
    const body = (await health.json()) as { ok: boolean; productId: string; count: number; priced: number };
    assert.equal(body.ok, true);
    assert.equal(body.productId, "ink-broadbill-dir");
    assert.equal(body.count, 165);
    assert.equal(body.priced, 30);

    const xorig = await api.request("https://inkbroadbill.windseed.app/api/submissions", {
      method: "POST", headers: { Origin: "https://evil.example", "Content-Type": "application/json" }, body: "{}",
    });
    assert.equal(xorig.status, 403);
    const proDl = await api.request("https://inkbroadbill.windseed.app/api/export/workbook?mode=pro");
    assert.equal(proDl.status, 401);
    const emptyOut = await api.request("https://inkbroadbill.windseed.app/api/account/logout", {
      method: "POST", headers: { Origin: "https://inkbroadbill.windseed.app" },
    });
    assert.notEqual(emptyOut.status, 415);
  });
});
