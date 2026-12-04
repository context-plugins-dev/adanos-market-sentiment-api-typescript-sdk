import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bullish mentions */
export type BullishPctXTrendingSector = number;

export const bullishPctXTrendingSectorInternalSchema: Schema<BullishPctXTrendingSector> =
  s.of<BullishPctXTrendingSector>(s.union([s.int()]));

export const bullishPctXTrendingSectorSchema: Schema<BullishPctXTrendingSector> = s.lazySchema(() =>
  s.of<BullishPctXTrendingSector>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
