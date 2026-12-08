import { describe, expect, it } from "vitest";
import { resolveMerchant, searchMerchants } from "../merchants";
describe("resolveMerchant", () => {
    it("maps Amazon to online shopping not grocery", () => {
        const r = resolveMerchant("Amazon");
        expect(r.merchant).toBe("Amazon");
        expect(r.category).toBe("online");
        expect(r.matched).toBe(true);
    });
    it("maps Whole Foods to grocery", () => {
        const r = resolveMerchant("whole foods");
        expect(r.merchant).toBe("Whole Foods");
        expect(r.category).toBe("grocery");
    });
    it("maps Shell to gas", () => {
        expect(resolveMerchant("shell").category).toBe("gas");
    });
    it("keeps unknown merchants unmatched", () => {
        const r = resolveMerchant("Obscure Local Cafe");
        expect(r.matched).toBe(false);
        expect(r.merchant).toBe("Obscure Local Cafe");
    });
    it("falls back to the other category with matched false for unrecognized merchants", () => {
        const r = resolveMerchant("Zzz Mystery Mart");
        expect(r.matched).toBe(false);
        expect(r.category).toBe("other");
        expect(r.merchant).toBe("Zzz Mystery Mart");
        expect(r.isOnline).toBe(true);
    });
    it("resolves mixed-case merchant names", () => {
        expect(resolveMerchant("wHoLe FoOdS").merchant).toBe("Whole Foods");
        expect(resolveMerchant("WHOLE FOODS").category).toBe("grocery");
        expect(resolveMerchant("Trader JOES").merchant).toBe("Trader Joe's");
    });
    it("resolves mixed-case alias names", () => {
        expect(resolveMerchant("UberEats").merchant).toBe("Uber Eats");
        expect(resolveMerchant("SBUX").merchant).toBe("Starbucks");
    });
    it("trims whitespace around merchant names", () => {
        const r = resolveMerchant("  amazon  ");
        expect(r.merchant).toBe("Amazon");
        expect(r.matched).toBe(true);
    });
    it("returns unmatched for an empty string", () => {
        const r = resolveMerchant("");
        expect(r.matched).toBe(false);
        expect(r.category).toBe("other");
        expect(r.merchant).toBe("");
    });
    it("returns unmatched for whitespace-only input", () => {
        const r = resolveMerchant("   ");
        expect(r.matched).toBe(false);
        expect(r.category).toBe("other");
    });
    it("returns unmatched for special-character input", () => {
        for (const q of ["!!!", "***", "<>$#@"]) {
            const r = resolveMerchant(q);
            expect(r.matched).toBe(false);
            expect(r.category).toBe("other");
        }
    });
});
describe("searchMerchants", () => {
    it("ranks exact Amazon above Amazon Fresh", () => {
        const hits = searchMerchants("amazon");
        expect(hits[0]?.name).toBe("Amazon");
    });
});
