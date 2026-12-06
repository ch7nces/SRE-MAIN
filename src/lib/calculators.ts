/**
 * Quantity and cost estimate logic. Pure functions, no UI.
 * Dimensions are never hard-coded here: callers pass verified face sizes
 * (from config below once the owner confirms them, or typed in by the visitor).
 */

/** Owner-confirmed face sizes in inches (length × height). Leave null until verified. */
export const VERIFIED_SIZES: {
  aac: Record<"4-inch" | "6-inch" | "8-inch", { faceL: number; faceH: number } | null>;
  paver: { label: string; coverageSqIn: number }[];
} = {
  aac: { "4-inch": null, "6-inch": null, "8-inch": null },
  paver: [],
};

/** Owner-approved unit rates (₹ per unit). Empty = show "Request Best Price". Never put purchase rates here. */
export const APPROVED_RATES: Record<string, { unit: string; rate: number }> = {};

const pos = (n: number) => Number.isFinite(n) && n > 0;

export interface PieceEstimate {
  grossArea: number; // sq. ft.
  netArea: number; // sq. ft.
  basePieces: number;
  wastagePieces: number;
  totalPieces: number;
}

/**
 * pieces = ceil(net area (sq ft) × 144 / effective face area (sq in)),
 * effective face = (L + joint) × (H + joint). Wastage is added on top and rounded up.
 */
export function piecesForArea(opts: {
  grossArea: number;
  deductions?: number;
  faceL: number;
  faceH: number;
  joint?: number;
  wastagePct?: number;
}): PieceEstimate | null {
  const joint = opts.joint ?? 0;
  const deductions = opts.deductions ?? 0;
  const wastage = opts.wastagePct ?? 0;
  if (!pos(opts.grossArea) || !pos(opts.faceL) || !pos(opts.faceH) || joint < 0 || deductions < 0 || wastage < 0) return null;
  const netArea = Math.max(0, opts.grossArea - deductions);
  const face = (opts.faceL + joint) * (opts.faceH + joint);
  // round to 6 dp first so floating error (e.g. 90.0000001) never adds a piece
  const basePieces = Math.ceil(Number(((netArea * 144) / face).toFixed(6)));
  const totalPieces = Math.ceil(Number((basePieces * (1 + wastage / 100)).toFixed(6)));
  return { grossArea: opts.grossArea, netArea, basePieces, wastagePieces: totalPieces - basePieces, totalPieces };
}

/** Paver: coverage per piece in sq in, so pieces = ceil(area × 144 / coverage). */
export function paverPieces(opts: { area: number; coverageSqIn: number; wastagePct?: number }): PieceEstimate | null {
  const side = Math.sqrt(opts.coverageSqIn);
  return piecesForArea({ grossArea: opts.area, faceL: side, faceH: side, wastagePct: opts.wastagePct ?? 0 });
}

/** Estimated material cost = quantity × approved rate. Null when no approved rate. Excludes freight, tax, labour, installation. */
export function materialCost(quantity: number, rate: number | undefined): number | null {
  if (rate === undefined || !pos(rate) || !pos(quantity)) return null;
  return Math.round(quantity * rate * 100) / 100;
}
