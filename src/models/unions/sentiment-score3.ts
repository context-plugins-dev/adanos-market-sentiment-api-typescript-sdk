import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average news sentiment score for this asset */
export type SentimentScore3 = number;

export const sentimentScore3InternalSchema: Schema<SentimentScore3> = s.of<SentimentScore3>(
  s.union([s.float64()]),
);

export const sentimentScore3Schema: Schema<SentimentScore3> = s.lazySchema(() =>
  s.of<SentimentScore3>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
