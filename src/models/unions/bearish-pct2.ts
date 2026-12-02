import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Outcome-aware bearish market-direction percentage for this date */
export type BearishPct2 = number;

export const bearishPct2InternalSchema: Schema<BearishPct2> = s.of<BearishPct2>(s.union([s.int()]));

export const bearishPct2Schema: Schema<BearishPct2> = s.lazySchema(() =>
  s.of<BearishPct2>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
