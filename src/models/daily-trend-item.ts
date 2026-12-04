import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import {
  buzzScoreDailyTrendItemInternalSchema,
  buzzScoreDailyTrendItemSchema,
  type BuzzScoreDailyTrendItem,
} from "./unions/buzz-score-daily-trend-item.js";
import {
  sentimentScoreDailyTrendItemInternalSchema,
  sentimentScoreDailyTrendItemSchema,
  type SentimentScoreDailyTrendItem,
} from "./unions/sentiment-score-daily-trend-item.js";

/** Daily trend data point. */
export type DailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Attributed mention count for this date, including inherited thread-context mentions */
  mentions: number;
  /** Average sentiment score for this date */
  sentimentScore?: SentimentScoreDailyTrendItem;
  /**
   * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields
   * are already filled
   */
  buzzScore?: BuzzScoreDailyTrendItem;
  /**
   * Bullish mention percentage for this date, calculated from positive sentiment-classified
   * mentions
   */
  bullishPct?: BullishPct;
  /**
   * Bearish mention percentage for this date, calculated from negative sentiment-classified
   * mentions
   */
  bearishPct?: BearishPct;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dailyTrendItemProperties: s.Shape<DailyTrendItem> = {
  date: s.dateOnly(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreDailyTrendItemInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreDailyTrendItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
  },
};

export const dailyTrendItemInternalSchema: Schema<DailyTrendItem> = s.object<DailyTrendItem>(
  dailyTrendItemProperties,
  { additionalProperties: s.json() },
);

export const dailyTrendItemSchema: Schema<DailyTrendItem> = s.lazySchema(() =>
  s.object<DailyTrendItem>(
    {
      ...dailyTrendItemProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreDailyTrendItemSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreDailyTrendItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
