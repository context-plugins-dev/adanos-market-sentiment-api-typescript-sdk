import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bearish mentions */
export type BearishPct1 = number;

export const bearishPct1InternalSchema: Schema<BearishPct1> = s.of<BearishPct1>(s.union([s.int()]));

export const bearishPct1Schema: Schema<BearishPct1> = s.lazySchema(() =>
  s.of<BearishPct1>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
