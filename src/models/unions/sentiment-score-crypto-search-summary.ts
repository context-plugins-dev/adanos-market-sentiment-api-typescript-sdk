import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score over the last 7 UTC calendar days */
export type SentimentScoreCryptoSearchSummary = number;

export const sentimentScoreCryptoSearchSummaryInternalSchema: Schema<SentimentScoreCryptoSearchSummary> =
  s.of<SentimentScoreCryptoSearchSummary>(s.union([s.float64()]));

export const sentimentScoreCryptoSearchSummarySchema: Schema<SentimentScoreCryptoSearchSummary> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoSearchSummary>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
