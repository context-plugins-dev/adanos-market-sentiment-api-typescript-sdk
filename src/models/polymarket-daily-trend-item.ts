import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct2InternalSchema, bearishPct2Schema, type BearishPct2 } from "./unions/bearish-pct2.js";
import { bullishPct2InternalSchema, bullishPct2Schema, type BullishPct2 } from "./unions/bullish-pct2.js";
import { buzzScore2InternalSchema, buzzScore2Schema, type BuzzScore2 } from "./unions/buzz-score2.js";
import {
  sentimentScore3InternalSchema,
  sentimentScore3Schema,
  type SentimentScore3,
} from "./unions/sentiment-score3.js";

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
  sentimentScore?: SentimentScore3;
  /**
   * Buzz score on this date; null when neither a daily aggregate nor a live fallback could be
   * computed for this date
   */
  buzzScore?: BuzzScore2;
  /** Outcome-aware bullish market-direction percentage for this date */
  bullishPct?: BullishPct2;
  /** Outcome-aware bearish market-direction percentage for this date */
  bearishPct?: BearishPct2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketDailyTrendItemProperties: s.Shape<PolymarketDailyTrendItem> = {
  date: s.string(),
  tradeCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore3InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore2InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct2InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct2InternalSchema)),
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
      sentimentScore: s.optional(s.lazy(() => sentimentScore3Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore2Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct2Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct2Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
