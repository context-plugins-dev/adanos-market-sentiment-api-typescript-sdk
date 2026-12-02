import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore2InternalSchema, buzzScore2Schema, type BuzzScore2 } from "./unions/buzz-score2.js";
import {
  sentimentScore2InternalSchema,
  sentimentScore2Schema,
  type SentimentScore2,
} from "./unions/sentiment-score2.js";
import { trend11Schema, type Trend11 } from "./unions/trend11.js";

/** Compact last-7-days summary attached to X search results. */
export type XSearchSummary = {
  /** Tweet mentions in the last 7 UTC calendar days */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScore2;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and
   * author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: Trend11;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScore2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xSearchSummaryProperties: s.Shape<XSearchSummary> = {
  mentions: s.int(),
  buzzScore: buzzScore2InternalSchema,
  trend: s.optional(s.lazy(() => trend11Schema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore2InternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const xSearchSummaryInternalSchema: Schema<XSearchSummary> = s.object<XSearchSummary>(
  xSearchSummaryProperties,
  { additionalProperties: s.json() },
);

export const xSearchSummarySchema: Schema<XSearchSummary> = s.lazySchema(() =>
  s.object<XSearchSummary>(
    {
      ...xSearchSummaryProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScore2Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore2Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
