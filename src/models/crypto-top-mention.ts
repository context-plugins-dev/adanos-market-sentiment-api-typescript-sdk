import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
  type SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi,
} from "./unions/sentiment-label-adanos-market-sentiment-api-documentation-news-stocks-api.js";
import {
  sentimentScoreCryptoRawMentionItemInternalSchema,
  sentimentScoreCryptoRawMentionItemSchema,
  type SentimentScoreCryptoRawMentionItem,
} from "./unions/sentiment-score-crypto-raw-mention-item.js";
import { subredditSchema, type Subreddit } from "./unions/subreddit.js";

/** Top Reddit mention ordered by engagement. */
export type CryptoTopMention = {
  /** Mention text snippet */
  textSnippet: string;
  /** Sentiment score (-1 to +1) */
  sentimentScore?: SentimentScoreCryptoRawMentionItem;
  /** Sentiment label */
  sentimentLabel?: SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Upvote count */
  upvotes: number;
  /** Source subreddit */
  subreddit?: Subreddit;
  /** UTC timestamp of creation (ISO 8601) */
  createdUtc: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoTopMentionProperties: s.Shape<CryptoTopMention> = {
  textSnippet: s.string(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoRawMentionItemInternalSchema)),
  sentimentLabel: s.optional(
    s.lazy(() => sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema),
  ),
  upvotes: s.int(),
  subreddit: s.optional(s.lazy(() => subredditSchema)),
  createdUtc: s.dateTime(),
  _keysMap: {
    textSnippet: "text_snippet",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
    createdUtc: "created_utc",
  },
};

export const cryptoTopMentionInternalSchema: Schema<CryptoTopMention> = s.object<CryptoTopMention>(
  cryptoTopMentionProperties,
  { additionalProperties: s.json() },
);

export const cryptoTopMentionSchema: Schema<CryptoTopMention> = s.lazySchema(() =>
  s.object<CryptoTopMention>(
    {
      ...cryptoTopMentionProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
