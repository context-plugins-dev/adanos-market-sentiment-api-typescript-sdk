import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import { buzzScore1InternalSchema, buzzScore1Schema, type BuzzScore1 } from "./unions/buzz-score1.js";
import {
  sentimentScore1InternalSchema,
  sentimentScore1Schema,
  type SentimentScore1,
} from "./unions/sentiment-score1.js";

/** Daily trend data point. */
export type DailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Attributed mention count for this date, including inherited thread-context mentions */
  mentions: number;
  /** Average sentiment score for this date */
  sentimentScore?: SentimentScore1;
  /**
   * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields
   * are already filled
   */
  buzzScore?: BuzzScore1;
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
  sentimentScore: s.optional(s.lazy(() => sentimentScore1InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore1InternalSchema)),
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
      sentimentScore: s.optional(s.lazy(() => sentimentScore1Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore1Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
