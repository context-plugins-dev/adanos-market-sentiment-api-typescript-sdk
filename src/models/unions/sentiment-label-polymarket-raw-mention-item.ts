import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  sentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocksSchema,
  type SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks,
} from "../sentiment-label-adanos-market-sentiment-api-documentation-polymarket-stocks.js";

/**
 * Classification derived from `sentiment_score`: positive=bullish, negative=bearish, neutral=flat;
 * null when `sentiment_score` is null
 */
export type SentimentLabelPolymarketRawMentionItem =
  SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks;

export const sentimentLabelPolymarketRawMentionItemSchema: Schema<SentimentLabelPolymarketRawMentionItem> =
  s.of<SentimentLabelPolymarketRawMentionItem>(
    s.union([s.lazy(() => sentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocksSchema)]),
  );
