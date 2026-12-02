import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  polymarketTopMentionInternalSchema,
  polymarketTopMentionSchema,
  type PolymarketTopMention,
} from "../polymarket-top-mention.js";

/**
 * Top markets with an active/open snapshot during the retained snapshot portion of the selected
 * UTC-day period for this ticker (including the current UTC day so far), capped at 10 and sorted as
 * representative sentiment evidence: outcome-aware directional markets first, opposing signals kept
 * visible when present, then trade count, with non-open markets de-prioritized and 24h volume and
 * liquidity as tie-breakers. For windows longer than raw snapshot retention, ticker analytics still
 * use daily aggregates, while this list is limited to retained market snapshots. Item prices and
 * liquidity come from the selected in-period snapshot, not necessarily the current market state.
 * `active` indicates whether the market is currently open, so historical in-period evidence can now
 * have a non-open current state. `market_status` gives the compact current state.
 */
export type TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks = PolymarketTopMention[];

export const topMentionsAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema: Schema<TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.of<TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks>(
    s.union([s.array(s.lazy(() => polymarketTopMentionInternalSchema))]),
  );

export const topMentionsAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: Schema<TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.lazySchema(() =>
    s.of<TopMentionsAdanosMarketSentimentApiDocumentationPolymarketStocks>(
      s.union([s.array(s.lazy(() => polymarketTopMentionSchema))]),
    ),
  );
