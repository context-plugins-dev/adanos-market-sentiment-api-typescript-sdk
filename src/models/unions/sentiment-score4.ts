import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment (-1 to +1, null if no mentions) */
export type SentimentScore4 = number;

export const sentimentScore4InternalSchema: Schema<SentimentScore4> = s.of<SentimentScore4>(
  s.union([s.float64()]),
);

export const sentimentScore4Schema: Schema<SentimentScore4> = s.lazySchema(() =>
  s.of<SentimentScore4>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
