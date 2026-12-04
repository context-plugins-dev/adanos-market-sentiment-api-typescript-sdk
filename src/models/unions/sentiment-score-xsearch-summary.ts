import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score over the last 7 UTC calendar days */
export type SentimentScoreXSearchSummary = number;

export const sentimentScoreXSearchSummaryInternalSchema: Schema<SentimentScoreXSearchSummary> =
  s.of<SentimentScoreXSearchSummary>(s.union([s.float64()]));

export const sentimentScoreXSearchSummarySchema: Schema<SentimentScoreXSearchSummary> = s.lazySchema(() =>
  s.of<SentimentScoreXSearchSummary>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
