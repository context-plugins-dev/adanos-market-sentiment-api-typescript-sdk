import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctPolymarketDailyTrendItemInternalSchema,
  bearishPctPolymarketDailyTrendItemSchema,
  type BearishPctPolymarketDailyTrendItem,
} from "./unions/bearish-pct-polymarket-daily-trend-item.js";
import {
  bullishPctPolymarketDailyTrendItemInternalSchema,
  bullishPctPolymarketDailyTrendItemSchema,
  type BullishPctPolymarketDailyTrendItem,
} from "./unions/bullish-pct-polymarket-daily-trend-item.js";
import {
  buzzScorePolymarketDailyTrendItemInternalSchema,
  buzzScorePolymarketDailyTrendItemSchema,
  type BuzzScorePolymarketDailyTrendItem,
} from "./unions/buzz-score-polymarket-daily-trend-item.js";
import {
  sentimentScorePolymarketDailyTrendItemInternalSchema,
  sentimentScorePolymarketDailyTrendItemSchema,
  type SentimentScorePolymarketDailyTrendItem,
} from "./unions/sentiment-score-polymarket-daily-trend-item.js";

/** Daily trend item for stock detail endpoint. */
export type PolymarketDailyTrendItem = {
  /** Date in YYYY-MM-DD format */
  date: string;
  /** Trade count on this date */
  tradeCount: number;
  /**
   * Outcome-aware implied sentiment on this date; can come from orderbook evidence or legacy traded
   * price evidence, null when no sentiment evidence exists
   */
  sentimentScore?: SentimentScorePolymarketDailyTrendItem;
  /**
   * Buzz score on this date; null when neither a daily aggregate nor a live fallback could be
   * computed for this date
   */
  buzzScore?: BuzzScorePolymarketDailyTrendItem;
  /** Outcome-aware bullish market-direction percentage for this date */
  bullishPct?: BullishPctPolymarketDailyTrendItem;
  /** Outcome-aware bearish market-direction percentage for this date */
  bearishPct?: BearishPctPolymarketDailyTrendItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketDailyTrendItemProperties: s.Shape<PolymarketDailyTrendItem> = {
  date: s.string(),
  tradeCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketDailyTrendItemInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScorePolymarketDailyTrendItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctPolymarketDailyTrendItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctPolymarketDailyTrendItemInternalSchema)),
  _keysMap: {
    tradeCount: "trade_count",
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
  },
};

export const polymarketDailyTrendItemInternalSchema: Schema<PolymarketDailyTrendItem> =
  s.object<PolymarketDailyTrendItem>(polymarketDailyTrendItemProperties, { additionalProperties: s.json() });

export const polymarketDailyTrendItemSchema: Schema<PolymarketDailyTrendItem> = s.lazySchema(() =>
  s.object<PolymarketDailyTrendItem>(
    {
      ...polymarketDailyTrendItemProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketDailyTrendItemSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScorePolymarketDailyTrendItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctPolymarketDailyTrendItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctPolymarketDailyTrendItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
