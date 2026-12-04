import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this source in the selected period */
export type SentimentScoreNewsSourceCount = number;

export const sentimentScoreNewsSourceCountInternalSchema: Schema<SentimentScoreNewsSourceCount> =
  s.of<SentimentScoreNewsSourceCount>(s.union([s.float64()]));

export const sentimentScoreNewsSourceCountSchema: Schema<SentimentScoreNewsSourceCount> = s.lazySchema(() =>
  s.of<SentimentScoreNewsSourceCount>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
