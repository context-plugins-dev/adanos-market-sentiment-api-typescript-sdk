import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this author's mentions in the selected period */
export type SentimentScoreXTopAuthor = number;

export const sentimentScoreXTopAuthorInternalSchema: Schema<SentimentScoreXTopAuthor> =
  s.of<SentimentScoreXTopAuthor>(s.union([s.float64()]));

export const sentimentScoreXTopAuthorSchema: Schema<SentimentScoreXTopAuthor> = s.lazySchema(() =>
  s.of<SentimentScoreXTopAuthor>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
