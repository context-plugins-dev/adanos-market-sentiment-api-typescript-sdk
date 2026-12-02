import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct2InternalSchema, bearishPct2Schema, type BearishPct2 } from "./unions/bearish-pct2.js";
import { bullishPct2InternalSchema, bullishPct2Schema, type BullishPct2 } from "./unions/bullish-pct2.js";
import { buzzScore5InternalSchema, buzzScore5Schema, type BuzzScore5 } from "./unions/buzz-score5.js";
import {
  sentimentScore6InternalSchema,
  sentimentScore6Schema,
  type SentimentScore6,
} from "./unions/sentiment-score6.js";

/** Daily trend data point for X/Twitter. */
export type XDailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Number of tweet mentions on this date */
  mentions: number;
  /** Average sentiment score for the day */
  sentimentScore?: SentimentScore6;
  /**
   * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields
   * are already filled
   */
  buzzScore?: BuzzScore5;
  /**
   * Bullish tweet percentage for this date, calculated from positive sentiment-classified tweets
   */
  bullishPct?: BullishPct2;
  /**
   * Bearish tweet percentage for this date, calculated from negative sentiment-classified tweets
   */
  bearishPct?: BearishPct2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xDailyTrendItemProperties: s.Shape<XDailyTrendItem> = {
  date: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore6InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore5InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct2InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct2InternalSchema)),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
  },
};

export const xDailyTrendItemInternalSchema: Schema<XDailyTrendItem> = s.object<XDailyTrendItem>(
  xDailyTrendItemProperties,
  { additionalProperties: s.json() },
);

export const xDailyTrendItemSchema: Schema<XDailyTrendItem> = s.lazySchema(() =>
  s.object<XDailyTrendItem>(
    {
      ...xDailyTrendItemProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScore6Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore5Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct2Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct2Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
