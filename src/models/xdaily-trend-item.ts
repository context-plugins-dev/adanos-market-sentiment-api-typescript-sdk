import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctXDailyTrendItemInternalSchema,
  bearishPctXDailyTrendItemSchema,
  type BearishPctXDailyTrendItem,
} from "./unions/bearish-pct-xdaily-trend-item.js";
import {
  bullishPctXDailyTrendItemInternalSchema,
  bullishPctXDailyTrendItemSchema,
  type BullishPctXDailyTrendItem,
} from "./unions/bullish-pct-xdaily-trend-item.js";
import {
  buzzScoreXDailyTrendItemInternalSchema,
  buzzScoreXDailyTrendItemSchema,
  type BuzzScoreXDailyTrendItem,
} from "./unions/buzz-score-xdaily-trend-item.js";
import {
  sentimentScoreXDailyTrendItemInternalSchema,
  sentimentScoreXDailyTrendItemSchema,
  type SentimentScoreXDailyTrendItem,
} from "./unions/sentiment-score-xdaily-trend-item.js";

/** Daily trend data point for X/Twitter. */
export type XDailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Number of tweet mentions on this date */
  mentions: number;
  /** Average sentiment score for the day */
  sentimentScore?: SentimentScoreXDailyTrendItem;
  /**
   * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields
   * are already filled
   */
  buzzScore?: BuzzScoreXDailyTrendItem;
  /**
   * Bullish tweet percentage for this date, calculated from positive sentiment-classified tweets
   */
  bullishPct?: BullishPctXDailyTrendItem;
  /**
   * Bearish tweet percentage for this date, calculated from negative sentiment-classified tweets
   */
  bearishPct?: BearishPctXDailyTrendItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xDailyTrendItemProperties: s.Shape<XDailyTrendItem> = {
  date: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXDailyTrendItemInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreXDailyTrendItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctXDailyTrendItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctXDailyTrendItemInternalSchema)),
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
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXDailyTrendItemSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreXDailyTrendItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctXDailyTrendItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctXDailyTrendItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
