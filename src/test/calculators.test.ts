import { describe, expect, it } from "vitest";
import { materialCost, paverPieces, piecesForArea } from "@/lib/calculators";

describe("jali / block quantity", () => {
  it("brief example: 10×4 ft wall, 8×8 in jali, no joint = 90 pieces, 3% extra = 93", () => {
    const r = piecesForArea({ grossArea: 40, faceL: 8, faceH: 8, wastagePct: 3 })!;
    expect(r.basePieces).toBe(90);
    expect(r.totalPieces).toBe(93);
    expect(r.wastagePieces).toBe(3);
  });
  it("joint allowance enlarges the effective face", () => {
    expect(piecesForArea({ grossArea: 40, faceL: 8, faceH: 8, joint: 0.5 })!.basePieces).toBe(80);
  });
  it("door/window deductions reduce net area", () => {
    const r = piecesForArea({ grossArea: 40, deductions: 20, faceL: 8, faceH: 8 })!;
    expect(r.netArea).toBe(20);
    expect(r.basePieces).toBe(45);
  });
  it("rounds up to whole pieces", () => {
    expect(piecesForArea({ grossArea: 1, faceL: 10, faceH: 10 })!.basePieces).toBe(2);
  });
  it("returns null without verified dimensions", () => {
    expect(piecesForArea({ grossArea: 40, faceL: 0, faceH: 8 })).toBeNull();
  });
});

describe("paver quantity", () => {
  it("100 sq ft at 36 sq in per piece = 400 pieces, 5% wastage = 420", () => {
    const r = paverPieces({ area: 100, coverageSqIn: 36, wastagePct: 5 })!;
    expect(r.basePieces).toBe(400);
    expect(r.totalPieces).toBe(420);
  });
});

describe("material cost", () => {
  it("quantity × approved rate", () => expect(materialCost(93, 50)).toBe(4650));
  it("no approved rate → no price", () => expect(materialCost(93, undefined)).toBeNull());
});
