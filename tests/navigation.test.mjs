import test from "node:test";
import assert from "node:assert/strict";
import { normalizeRoute } from "../lib/navigation.ts";

test("legacy pages lead to the real screen without losing product or request IDs", () => {
  const paths = {
    P01: "C01", C15: "C02", C16: "C02/type%3DMasa",
    "C08/7/2": "C03/7/2/inquiry", "E04/0/2": "C03/0/2/inquiry",
    "C09/1025": "C10/1025", "C11/1023": "C10/1023", "E05/1024": "C10/1024",
    "S04/7": "S03/7", "S07/1025": "S06/1025", "S12/1023": "S06/1023",
    S11: "S05", S09: "S08/settings", menu: "S01/menu",
    L03: "L02/verify", "L05/shop": "L04/shop/reset", L08: "L06",
    "A02/7/1": "A01/7/1/design", M04: "C03", filters: "C02//filters", E02: "C05",
  };
  for (const [from, to] of Object.entries(paths)) {
    assert.equal(normalizeRoute(from), to);
    assert.equal(normalizeRoute(to), to);
  }
});
test("real routes and error pages remain accessible", () => {
  for (const route of ["C01", "C02/type%3DMasa", "C03/2/0", "C17", "A01/scan", "A03/new/2/0", "A03/library", "L01", "S01", "E11", "E12"]) {
    assert.equal(normalizeRoute(route), route);
  }
});
