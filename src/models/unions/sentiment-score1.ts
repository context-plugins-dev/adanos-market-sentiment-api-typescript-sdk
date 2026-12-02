import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this date */
export type SentimentScore1 = number;

export const sentimentScore1InternalSchema: Schema<SentimentScore1> = s.of<SentimentScore1>(
  s.union([s.float64()]),
);

export const sentimentScore1Schema: Schema<SentimentScore1> = s.lazySchema(() =>
  s.of<SentimentScore1>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
