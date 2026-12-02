import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide average tweet sentiment score */
export type SentimentScore10 = number;

export const sentimentScore10InternalSchema: Schema<SentimentScore10> = s.of<SentimentScore10>(
  s.union([s.float64()]),
);

export const sentimentScore10Schema: Schema<SentimentScore10> = s.lazySchema(() =>
  s.of<SentimentScore10>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
