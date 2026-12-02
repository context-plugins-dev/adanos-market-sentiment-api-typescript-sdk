import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score over the last 7 UTC calendar days */
export type SentimentScore = number;

export const sentimentScoreInternalSchema: Schema<SentimentScore> = s.of<SentimentScore>(
  s.union([s.float64()]),
);

export const sentimentScoreSchema: Schema<SentimentScore> = s.lazySchema(() =>
  s.of<SentimentScore>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
