import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz score over the last 7 UTC calendar days */
export type BuzzScorePolymarketSearchSummary = number;

export const buzzScorePolymarketSearchSummaryInternalSchema: Schema<BuzzScorePolymarketSearchSummary> =
  s.of<BuzzScorePolymarketSearchSummary>(s.union([s.float64()]));

export const buzzScorePolymarketSearchSummarySchema: Schema<BuzzScorePolymarketSearchSummary> = s.lazySchema(
  () => s.of<BuzzScorePolymarketSearchSummary>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
