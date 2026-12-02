import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz score over the last 7 UTC calendar days */
export type BuzzScore = number;

export const buzzScoreInternalSchema: Schema<BuzzScore> = s.of<BuzzScore>(s.union([s.float64()]));

export const buzzScoreSchema: Schema<BuzzScore> = s.lazySchema(() =>
  s.of<BuzzScore>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
