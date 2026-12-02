import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketStatus1Schema, type MarketStatus1 } from "./market-status1.js";
import { buzzScore3InternalSchema, buzzScore3Schema, type BuzzScore3 } from "./unions/buzz-score3.js";
import { endDate1Schema, type EndDate1 } from "./unions/end-date1.js";
import { noPrice1InternalSchema, noPrice1Schema, type NoPrice1 } from "./unions/no-price1.js";
import { tradeCount1InternalSchema, tradeCount1Schema, type TradeCount1 } from "./unions/trade-count1.js";
import { yesPrice1InternalSchema, yesPrice1Schema, type YesPrice1 } from "./unions/yes-price1.js";

/** Top Polymarket market for a ticker with current open/closed state. */
export type PolymarketTopMention = {
  /** Polymarket condition ID */
  conditionId: string;
  /** Market question/title */
  question: string;
  /** Derived market type */
  marketType: string;
  /** UTC-day trade count from the selected in-period snapshot */
  tradeCount?: TradeCount1;
  /**
   * Outcome-aware market price sentiment for the selected in-period snapshot; prefers orderbook
   * midpoint when available, falls back to YES/NO price and returns neutral 0.0 when direction is
   * unclassified
   */
  sentimentScore: number;
  /** Market-level activity buzz score for this selected in-period snapshot */
  buzzScore?: BuzzScore3;
  /** YES price from the selected in-period snapshot; not necessarily live */
  yesPrice?: YesPrice1;
  /** NO price from the selected in-period snapshot; not necessarily live */
  noPrice?: NoPrice1;
  /** Selected in-period snapshot liquidity in USD; not necessarily live */
  liquidity: number;
  /** Selected in-period snapshot rolling 24h volume in USD; not necessarily live */
  volume24H: number;
  /** Market end date (ISO) */
  endDate?: EndDate1;
  /**
   * Whether the representative market state is open; snapshot-backed rows use current state,
   * historical daily examples use stored representative state
   */
  active: boolean;
  /**
   * Compact market status for this representative item; snapshot-backed rows use current state,
   * historical daily examples use stored representative state
   */
  marketStatus: MarketStatus1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketTopMentionProperties: s.Shape<PolymarketTopMention> = {
  conditionId: s.string(),
  question: s.string(),
  marketType: s.string(),
  tradeCount: s.optional(s.lazy(() => tradeCount1InternalSchema)),
  sentimentScore: s.float64(),
  buzzScore: s.optional(s.lazy(() => buzzScore3InternalSchema)),
  yesPrice: s.optional(s.lazy(() => yesPrice1InternalSchema)),
  noPrice: s.optional(s.lazy(() => noPrice1InternalSchema)),
  liquidity: s.float64(),
  volume24H: s.float64(),
  endDate: s.optional(s.lazy(() => endDate1Schema)),
  active: s.boolean(),
  marketStatus: marketStatus1Schema,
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
      tradeCount: s.optional(s.lazy(() => tradeCount1Schema)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      buzzScore: s.optional(s.lazy(() => buzzScore3Schema)),
      yesPrice: s.optional(s.lazy(() => yesPrice1Schema)),
      noPrice: s.optional(s.lazy(() => noPrice1Schema)),
      liquidity: s.float64().check(s.gte(0)),
      volume24H: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
