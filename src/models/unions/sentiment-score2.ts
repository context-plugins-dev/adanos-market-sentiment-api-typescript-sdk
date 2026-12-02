import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average sentiment score for this source in the selected period */
export type SentimentScore2 = number;

export const sentimentScore2InternalSchema: Schema<SentimentScore2> = s.of<SentimentScore2>(
  s.union([s.float64()]),
);

export const sentimentScore2Schema: Schema<SentimentScore2> = s.lazySchema(() =>
  s.of<SentimentScore2>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
