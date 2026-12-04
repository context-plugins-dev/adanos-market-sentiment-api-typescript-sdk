import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctCryptoDailyTrendItemInternalSchema,
  bearishPctCryptoDailyTrendItemSchema,
  type BearishPctCryptoDailyTrendItem,
} from "./unions/bearish-pct-crypto-daily-trend-item.js";
import {
  bullishPctCryptoDailyTrendItemInternalSchema,
  bullishPctCryptoDailyTrendItemSchema,
  type BullishPctCryptoDailyTrendItem,
} from "./unions/bullish-pct-crypto-daily-trend-item.js";
import {
  buzzScoreCryptoDailyTrendItemInternalSchema,
  buzzScoreCryptoDailyTrendItemSchema,
  type BuzzScoreCryptoDailyTrendItem,
} from "./unions/buzz-score-crypto-daily-trend-item.js";
import {
  sentimentScoreCryptoDailyTrendItemInternalSchema,
  sentimentScoreCryptoDailyTrendItemSchema,
  type SentimentScoreCryptoDailyTrendItem,
} from "./unions/sentiment-score-crypto-daily-trend-item.js";

/** Daily trend datapoint for a crypto symbol. */
export type CryptoDailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Attributed mention count for the day, including inherited thread-context mentions */
  mentions: number;
  /** Average sentiment score for the day */
  sentimentScore?: SentimentScoreCryptoDailyTrendItem;
  /**
   * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields
   * are already filled
   */
  buzzScore?: BuzzScoreCryptoDailyTrendItem;
  /**
   * Bullish mention percentage for the day, calculated from positive sentiment-classified mentions
   */
  bullishPct?: BullishPctCryptoDailyTrendItem;
  /**
   * Bearish mention percentage for the day, calculated from negative sentiment-classified mentions
   */
  bearishPct?: BearishPctCryptoDailyTrendItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoDailyTrendItemProperties: s.Shape<CryptoDailyTrendItem> = {
  date: s.dateOnly(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoDailyTrendItemInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreCryptoDailyTrendItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctCryptoDailyTrendItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctCryptoDailyTrendItemInternalSchema)),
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
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoDailyTrendItemSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreCryptoDailyTrendItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctCryptoDailyTrendItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctCryptoDailyTrendItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
