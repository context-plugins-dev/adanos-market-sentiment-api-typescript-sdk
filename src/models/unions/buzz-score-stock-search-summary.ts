import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz score over the last 7 UTC calendar days */
export type BuzzScoreStockSearchSummary = number;

export const buzzScoreStockSearchSummaryInternalSchema: Schema<BuzzScoreStockSearchSummary> =
  s.of<BuzzScoreStockSearchSummary>(s.union([s.float64()]));

export const buzzScoreStockSearchSummarySchema: Schema<BuzzScoreStockSearchSummary> = s.lazySchema(() =>
  s.of<BuzzScoreStockSearchSummary>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
