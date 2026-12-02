import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service-wide average news sentiment score */
export type SentimentScore7 = number;

export const sentimentScore7InternalSchema: Schema<SentimentScore7> = s.of<SentimentScore7>(
  s.union([s.float64()]),
);

export const sentimentScore7Schema: Schema<SentimentScore7> = s.lazySchema(() =>
  s.of<SentimentScore7>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
