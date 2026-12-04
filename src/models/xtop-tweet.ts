import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorXTopTweetSchema, type AuthorXTopTweet } from "./unions/author-xtop-tweet.js";
import { createdAtSchema, type CreatedAt } from "./unions/created-at.js";
import {
  sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
  type SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi,
} from "./unions/sentiment-label-adanos-market-sentiment-api-documentation-news-stocks-api.js";
import {
  sentimentScoreXRawMentionItemInternalSchema,
  sentimentScoreXRawMentionItemSchema,
  type SentimentScoreXRawMentionItem,
} from "./unions/sentiment-score-xraw-mention-item.js";
import { viewsInternalSchema, viewsSchema, type Views } from "./unions/views.js";

/** Top tweet mention for a stock - highest engagement tweets. */
export type XTopTweet = {
  /**
   * Clean tweet paragraph around the detected ticker mention (truncated to 280 chars for this view)
   */
  textSnippet: string;
  /** Sentiment score (-1 to +1) */
  sentimentScore?: SentimentScoreXRawMentionItem;
  /** Sentiment label (positive/negative/neutral) */
  sentimentLabel?: SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Number of likes */
  likes: number;
  /** Number of retweets */
  retweets: number;
  /** Number of views */
  views?: Views;
  /** Author username */
  author?: AuthorXTopTweet;
  /** Tweet creation time (ISO 8601) */
  createdAt?: CreatedAt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xTopTweetProperties: s.Shape<XTopTweet> = {
  textSnippet: s.string(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXRawMentionItemInternalSchema)),
  sentimentLabel: s.optional(
    s.lazy(() => sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema),
  ),
  likes: s.int(),
  retweets: s.int(),
  views: s.optional(s.lazy(() => viewsInternalSchema)),
  author: s.optional(s.lazy(() => authorXTopTweetSchema)),
  createdAt: s.optional(s.lazy(() => createdAtSchema)),
  _keysMap: {
    textSnippet: "text_snippet",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
    createdAt: "created_at",
  },
};

export const xTopTweetInternalSchema: Schema<XTopTweet> = s.object<XTopTweet>(xTopTweetProperties, {
  additionalProperties: s.json(),
});

export const xTopTweetSchema: Schema<XTopTweet> = s.lazySchema(() =>
  s.object<XTopTweet>(
    {
      ...xTopTweetProperties,
      textSnippet: s.string().check(s.maxLength(280)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXRawMentionItemSchema)),
      likes: s.int().check(s.gte(0)),
      retweets: s.int().check(s.gte(0)),
      views: s.optional(s.lazy(() => viewsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
