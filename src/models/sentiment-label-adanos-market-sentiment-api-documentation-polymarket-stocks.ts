import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks = {
  Positive: "positive",
  Negative: "negative",
  Neutral: "neutral",
} as const;
export type SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks =
  | (typeof SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks)[keyof typeof SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks]
  | (string & {});

export const sentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: EnumSchema<SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.enumOf<SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks>(
    SentimentLabelAdanosMarketSentimentApiDocumentationPolymarketStocks,
  );
