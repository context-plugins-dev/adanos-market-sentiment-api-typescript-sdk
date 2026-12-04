import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketStatusSchema, type MarketStatus } from "./market-status.js";
import { endDateSchema, type EndDate } from "./unions/end-date.js";
import { marketSlugSchema, type MarketSlug } from "./unions/market-slug.js";
import { noPriceInternalSchema, noPriceSchema, type NoPrice } from "./unions/no-price.js";
import {
  referencePriceTimestampSchema,
  type ReferencePriceTimestamp,
} from "./unions/reference-price-timestamp.js";
import { referencePriceSchema, type ReferencePrice } from "./unions/reference-price.js";
import {
  sentimentLabelPolymarketRawMentionItemSchema,
  type SentimentLabelPolymarketRawMentionItem,
} from "./unions/sentiment-label-polymarket-raw-mention-item.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import { strikePriceSchema, type StrikePrice } from "./unions/strike-price.js";
import { yesPriceInternalSchema, yesPriceSchema, type YesPrice } from "./unions/yes-price.js";

/** Raw Polymarket market snapshot row for one stock ticker. */
export type PolymarketRawMentionItem = {
  /** Polymarket condition ID */
  conditionId: string;
  /** Polymarket event ID */
  eventId: string;
  /** Polymarket market slug */
  marketSlug?: MarketSlug;
  /** Market question/title */
  question: string;
  /** Derived market type (`up_down`, `close_above`, `hit_target`, `earnings` or `other`) */
  marketType: string;
  /** Extracted strike price when available */
  strikePrice?: StrikePrice;
  /** YES price from this snapshot */
  yesPrice?: YesPrice;
  /** NO price from this snapshot */
  noPrice?: NoPrice;
  /** Stock reference price attached during scrape when needed for range-ladder classification */
  referencePrice?: ReferencePrice;
  /** Timestamp for `reference_price` when available */
  referencePriceTimestamp?: ReferencePriceTimestamp;
  /** Market liquidity in USD at snapshot time */
  liquidity: number;
  /** Rolling 24h market volume in USD at snapshot time */
  volume24H: number;
  /** UTC-day trade count observed for this market snapshot */
  tradeCount: number;
  /** UTC-day Polymarket BUY trades for this snapshot; activity counter, not bullishness */
  buyTrades: number;
  /** UTC-day Polymarket SELL trades for this snapshot; activity counter, not bearishness */
  sellTrades: number;
  /** UTC-day observed participant/proxy-wallet counter for this market snapshot */
  uniqueTraders: number;
  /**
   * Outcome-aware market price sentiment for this snapshot; prefers orderbook midpoint when
   * available, falls back to YES/NO price and is null when direction or evidence is unavailable
   */
  sentimentScore?: SentimentScore;
  /**
   * Classification derived from `sentiment_score`: positive=bullish, negative=bearish,
   * neutral=flat; null when `sentiment_score` is null
   */
  sentimentLabel?: SentimentLabelPolymarketRawMentionItem;
  /**
   * Market end timestamp when available. Unlike summary `top_mentions`, raw rows preserve the full
   * timestamp from the stored snapshot.
   */
  endDate?: EndDate;
  /** Whether the market is currently open; false for closed or ended markets */
  active: boolean;
  /** Compact current market status derived from active, closed, accepting_orders and end_date */
  marketStatus: MarketStatus;
  /** Snapshot fetch timestamp */
  fetchedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketRawMentionItemProperties: s.Shape<PolymarketRawMentionItem> = {
  conditionId: s.string(),
  eventId: s.string(),
  marketSlug: s.optional(s.lazy(() => marketSlugSchema)),
  question: s.string(),
  marketType: s.string(),
  strikePrice: s.optional(s.lazy(() => strikePriceSchema)),
  yesPrice: s.optional(s.lazy(() => yesPriceInternalSchema)),
  noPrice: s.optional(s.lazy(() => noPriceInternalSchema)),
  referencePrice: s.optional(s.lazy(() => referencePriceSchema)),
  referencePriceTimestamp: s.optional(s.lazy(() => referencePriceTimestampSchema)),
  liquidity: s.float64(),
  volume24H: s.float64(),
  tradeCount: s.int(),
  buyTrades: s.int(),
  sellTrades: s.int(),
  uniqueTraders: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  sentimentLabel: s.optional(s.lazy(() => sentimentLabelPolymarketRawMentionItemSchema)),
  endDate: s.optional(s.lazy(() => endDateSchema)),
  active: s.boolean(),
  marketStatus: marketStatusSchema,
  fetchedAt: s.dateTime(),
  _keysMap: {
    conditionId: "condition_id",
    eventId: "event_id",
    marketSlug: "market_slug",
    marketType: "market_type",
    strikePrice: "strike_price",
    yesPrice: "yes_price",
    noPrice: "no_price",
    referencePrice: "reference_price",
    referencePriceTimestamp: "reference_price_timestamp",
    volume24H: "volume_24h",
    tradeCount: "trade_count",
    buyTrades: "buy_trades",
    sellTrades: "sell_trades",
    uniqueTraders: "unique_traders",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
    endDate: "end_date",
    marketStatus: "market_status",
    fetchedAt: "fetched_at",
  },
};

export const polymarketRawMentionItemInternalSchema: Schema<PolymarketRawMentionItem> =
  s.object<PolymarketRawMentionItem>(polymarketRawMentionItemProperties, { additionalProperties: s.json() });

export const polymarketRawMentionItemSchema: Schema<PolymarketRawMentionItem> = s.lazySchema(() =>
  s.object<PolymarketRawMentionItem>(
    {
      ...polymarketRawMentionItemProperties,
      yesPrice: s.optional(s.lazy(() => yesPriceSchema)),
      noPrice: s.optional(s.lazy(() => noPriceSchema)),
      liquidity: s.float64().check(s.gte(0)),
      volume24H: s.float64().check(s.gte(0)),
      tradeCount: s.int().check(s.gte(0)),
      buyTrades: s.int().check(s.gte(0)),
      sellTrades: s.int().check(s.gte(0)),
      uniqueTraders: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
