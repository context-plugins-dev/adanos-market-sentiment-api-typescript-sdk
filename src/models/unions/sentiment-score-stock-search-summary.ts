import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score over the last 7 UTC calendar days */
export type SentimentScoreStockSearchSummary = number;

export const sentimentScoreStockSearchSummaryInternalSchema: Schema<SentimentScoreStockSearchSummary> =
  s.of<SentimentScoreStockSearchSummary>(s.union([s.float64()]));

export const sentimentScoreStockSearchSummarySchema: Schema<SentimentScoreStockSearchSummary> = s.lazySchema(
  () => s.of<SentimentScoreStockSearchSummary>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
