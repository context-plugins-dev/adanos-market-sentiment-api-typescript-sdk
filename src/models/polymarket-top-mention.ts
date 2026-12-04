import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketStatusPolymarketTopMentionSchema,
  type MarketStatusPolymarketTopMention,
} from "./market-status-polymarket-top-mention.js";
import {
  buzzScorePolymarketTopMentionInternalSchema,
  buzzScorePolymarketTopMentionSchema,
  type BuzzScorePolymarketTopMention,
} from "./unions/buzz-score-polymarket-top-mention.js";
import {
  endDatePolymarketTopMentionSchema,
  type EndDatePolymarketTopMention,
} from "./unions/end-date-polymarket-top-mention.js";
import {
  noPricePolymarketTopMentionInternalSchema,
  noPricePolymarketTopMentionSchema,
  type NoPricePolymarketTopMention,
} from "./unions/no-price-polymarket-top-mention.js";
import {
  tradeCountPolymarketTopMentionInternalSchema,
  tradeCountPolymarketTopMentionSchema,
  type TradeCountPolymarketTopMention,
} from "./unions/trade-count-polymarket-top-mention.js";
import {
  yesPricePolymarketTopMentionInternalSchema,
  yesPricePolymarketTopMentionSchema,
  type YesPricePolymarketTopMention,
} from "./unions/yes-price-polymarket-top-mention.js";

/** Top Polymarket market for a ticker with current open/closed state. */
export type PolymarketTopMention = {
  /** Polymarket condition ID */
  conditionId: string;
  /** Market question/title */
  question: string;
  /** Derived market type */
  marketType: string;
  /** UTC-day trade count from the selected in-period snapshot */
  tradeCount?: TradeCountPolymarketTopMention;
  /**
   * Outcome-aware market price sentiment for the selected in-period snapshot; prefers orderbook
   * midpoint when available, falls back to YES/NO price and returns neutral 0.0 when direction is
   * unclassified
   */
  sentimentScore: number;
  /** Market-level activity buzz score for this selected in-period snapshot */
  buzzScore?: BuzzScorePolymarketTopMention;
  /** YES price from the selected in-period snapshot; not necessarily live */
  yesPrice?: YesPricePolymarketTopMention;
  /** NO price from the selected in-period snapshot; not necessarily live */
  noPrice?: NoPricePolymarketTopMention;
  /** Selected in-period snapshot liquidity in USD; not necessarily live */
  liquidity: number;
  /** Selected in-period snapshot rolling 24h volume in USD; not necessarily live */
  volume24H: number;
  /** Market end date (ISO) */
  endDate?: EndDatePolymarketTopMention;
  /**
   * Whether the representative market state is open; snapshot-backed rows use current state,
   * historical daily examples use stored representative state
   */
  active: boolean;
  /**
   * Compact market status for this representative item; snapshot-backed rows use current state,
   * historical daily examples use stored representative state
   */
  marketStatus: MarketStatusPolymarketTopMention;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketTopMentionProperties: s.Shape<PolymarketTopMention> = {
  conditionId: s.string(),
  question: s.string(),
  marketType: s.string(),
  tradeCount: s.optional(s.lazy(() => tradeCountPolymarketTopMentionInternalSchema)),
  sentimentScore: s.float64(),
  buzzScore: s.optional(s.lazy(() => buzzScorePolymarketTopMentionInternalSchema)),
  yesPrice: s.optional(s.lazy(() => yesPricePolymarketTopMentionInternalSchema)),
  noPrice: s.optional(s.lazy(() => noPricePolymarketTopMentionInternalSchema)),
  liquidity: s.float64(),
  volume24H: s.float64(),
  endDate: s.optional(s.lazy(() => endDatePolymarketTopMentionSchema)),
  active: s.boolean(),
  marketStatus: marketStatusPolymarketTopMentionSchema,
  _keysMap: {
    conditionId: "condition_id",
    marketType: "market_type",
    tradeCount: "trade_count",
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
    yesPrice: "yes_price",
    noPrice: "no_price",
    volume24H: "volume_24h",
    endDate: "end_date",
    marketStatus: "market_status",
  },
};

export const polymarketTopMentionInternalSchema: Schema<PolymarketTopMention> =
  s.object<PolymarketTopMention>(polymarketTopMentionProperties, { additionalProperties: s.json() });

export const polymarketTopMentionSchema: Schema<PolymarketTopMention> = s.lazySchema(() =>
  s.object<PolymarketTopMention>(
    {
      ...polymarketTopMentionProperties,
      tradeCount: s.optional(s.lazy(() => tradeCountPolymarketTopMentionSchema)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      buzzScore: s.optional(s.lazy(() => buzzScorePolymarketTopMentionSchema)),
      yesPrice: s.optional(s.lazy(() => yesPricePolymarketTopMentionSchema)),
      noPrice: s.optional(s.lazy(() => noPricePolymarketTopMentionSchema)),
      liquidity: s.float64().check(s.gte(0)),
      volume24H: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
