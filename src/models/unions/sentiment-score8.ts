import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide weighted orderbook-aware implied sentiment score */
export type SentimentScore8 = number;

export const sentimentScore8InternalSchema: Schema<SentimentScore8> = s.of<SentimentScore8>(
  s.union([s.float64()]),
);

export const sentimentScore8Schema: Schema<SentimentScore8> = s.lazySchema(() =>
  s.of<SentimentScore8>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
