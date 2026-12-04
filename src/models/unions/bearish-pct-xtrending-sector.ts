import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Percentage of bearish mentions */
export type BearishPctXTrendingSector = number;

export const bearishPctXTrendingSectorInternalSchema: Schema<BearishPctXTrendingSector> =
  s.of<BearishPctXTrendingSector>(s.union([s.int()]));

export const bearishPctXTrendingSectorSchema: Schema<BearishPctXTrendingSector> = s.lazySchema(() =>
  s.of<BearishPctXTrendingSector>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
