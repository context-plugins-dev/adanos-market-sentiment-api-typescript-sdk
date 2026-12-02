import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score (-1 bearish to +1 bullish) */
export type SentimentScore5 = number;

export const sentimentScore5InternalSchema: Schema<SentimentScore5> = s.of<SentimentScore5>(
  s.union([s.float64()]),
);

export const sentimentScore5Schema: Schema<SentimentScore5> = s.lazySchema(() =>
  s.of<SentimentScore5>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
