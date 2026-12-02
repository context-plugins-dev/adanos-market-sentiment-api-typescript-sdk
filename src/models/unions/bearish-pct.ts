import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Bearish mention percentage for this date, calculated from negative sentiment-classified mentions
 */
export type BearishPct = number;

export const bearishPctInternalSchema: Schema<BearishPct> = s.of<BearishPct>(s.union([s.int()]));

export const bearishPctSchema: Schema<BearishPct> = s.lazySchema(() =>
  s.of<BearishPct>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
