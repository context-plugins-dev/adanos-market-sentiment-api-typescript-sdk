import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Sentiment label (positive/negative/neutral) */
export type SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi = string;

export const sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema: Schema<SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi> =
  s.of<SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi>(s.union([s.string()]));
