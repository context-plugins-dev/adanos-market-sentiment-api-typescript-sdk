import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Aggregated activity/flow buzz score using trades, volume, breadth, liquidity and participation
 */
export type BuzzScore7 = number;

export const buzzScore7InternalSchema: Schema<BuzzScore7> = s.of<BuzzScore7>(s.union([s.float64()]));

export const buzzScore7Schema: Schema<BuzzScore7> = s.lazySchema(() =>
  s.of<BuzzScore7>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
