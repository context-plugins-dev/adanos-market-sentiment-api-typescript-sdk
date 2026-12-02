import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct1InternalSchema, bearishPct1Schema, type BearishPct1 } from "./unions/bearish-pct1.js";
import { bullishPct1InternalSchema, bullishPct1Schema, type BullishPct1 } from "./unions/bullish-pct1.js";
import { buzzScore2InternalSchema, buzzScore2Schema, type BuzzScore2 } from "./unions/buzz-score2.js";
import {
  sentimentScore2InternalSchema,
  sentimentScore2Schema,
  type SentimentScore2,
} from "./unions/sentiment-score2.js";

/** Daily trend datapoint for a crypto symbol. */
export type CryptoDailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Attributed mention count for the day, including inherited thread-context mentions */
  mentions: number;
  /** Average sentiment score for the day */
  sentimentScore?: SentimentScore2;
  /**
   * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields
   * are already filled
   */
  buzzScore?: BuzzScore2;
  /**
   * Bullish mention percentage for the day, calculated from positive sentiment-classified mentions
   */
  bullishPct?: BullishPct1;
  /**
   * Bearish mention percentage for the day, calculated from negative sentiment-classified mentions
   */
  bearishPct?: BearishPct1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoDailyTrendItemProperties: s.Shape<CryptoDailyTrendItem> = {
  date: s.dateOnly(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore2InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore2InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct1InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct1InternalSchema)),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
  },
};

export const cryptoDailyTrendItemInternalSchema: Schema<CryptoDailyTrendItem> =
  s.object<CryptoDailyTrendItem>(cryptoDailyTrendItemProperties, { additionalProperties: s.json() });

export const cryptoDailyTrendItemSchema: Schema<CryptoDailyTrendItem> = s.lazySchema(() =>
  s.object<CryptoDailyTrendItem>(
    {
      ...cryptoDailyTrendItemProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScore2Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore2Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct1Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct1Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
