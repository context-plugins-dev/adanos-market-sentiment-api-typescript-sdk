import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Orderbook-aware implied sentiment over the last 7 UTC calendar days */
export type SentimentScorePolymarketSearchSummary = number;

export const sentimentScorePolymarketSearchSummaryInternalSchema: Schema<SentimentScorePolymarketSearchSummary> =
  s.of<SentimentScorePolymarketSearchSummary>(s.union([s.float64()]));

export const sentimentScorePolymarketSearchSummarySchema: Schema<SentimentScorePolymarketSearchSummary> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketSearchSummary>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
