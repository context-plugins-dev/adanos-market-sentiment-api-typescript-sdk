import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Sentiment score (-1 to +1) */
export type SentimentScore6 = number;

export const sentimentScore6InternalSchema: Schema<SentimentScore6> = s.of<SentimentScore6>(
  s.union([s.float64()]),
);

export const sentimentScore6Schema: Schema<SentimentScore6> = s.lazySchema(() =>
  s.of<SentimentScore6>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
