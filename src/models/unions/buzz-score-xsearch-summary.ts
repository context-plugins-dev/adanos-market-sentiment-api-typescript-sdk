import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz score over the last 7 UTC calendar days */
export type BuzzScoreXSearchSummary = number;

export const buzzScoreXSearchSummaryInternalSchema: Schema<BuzzScoreXSearchSummary> =
  s.of<BuzzScoreXSearchSummary>(s.union([s.float64()]));

export const buzzScoreXSearchSummarySchema: Schema<BuzzScoreXSearchSummary> = s.lazySchema(() =>
  s.of<BuzzScoreXSearchSummary>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
