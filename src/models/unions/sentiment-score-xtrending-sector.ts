import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Weighted average sentiment (-1 bearish to +1 bullish) */
export type SentimentScoreXTrendingSector = number;

export const sentimentScoreXTrendingSectorInternalSchema: Schema<SentimentScoreXTrendingSector> =
  s.of<SentimentScoreXTrendingSector>(s.union([s.float64()]));

export const sentimentScoreXTrendingSectorSchema: Schema<SentimentScoreXTrendingSector> = s.lazySchema(() =>
  s.of<SentimentScoreXTrendingSector>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
