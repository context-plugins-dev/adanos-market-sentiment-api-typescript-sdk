import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorSchema, type Author } from "./unions/author.js";
import { createdUtcSchema, type CreatedUtc } from "./unions/created-utc.js";
import { parentTweetIdSchema, type ParentTweetId } from "./unions/parent-tweet-id.js";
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

/** Raw tweet mention row for one stock ticker. */
export type XRawMentionItem = {
  /** Tweet identifier */
  tweetId: string;
  /** Public X/Twitter username, if scraped */
  author?: Author;
  /** Tweet text snippet */
  textSnippet: string;
  /** Tweet creation time in UTC (ISO 8601) when available */
  createdUtc?: CreatedUtc;
  /** Number of likes */
  likes: number;
  /** Number of retweets */
  retweets: number;
  /** Number of views */
  views?: Views;
  /** Whether this row comes from a reply tweet */
  isReply: boolean;
  /** Parent tweet identifier for replies */
  parentTweetId?: ParentTweetId;
  /** Sentiment score (-1 to +1) */
  sentimentScore?: SentimentScoreXRawMentionItem;
  /** Sentiment label (positive/negative/neutral) */
  sentimentLabel?: SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xRawMentionItemProperties: s.Shape<XRawMentionItem> = {
  tweetId: s.string(),
  author: s.optional(s.lazy(() => authorSchema)),
  textSnippet: s.string(),
  createdUtc: s.optional(s.lazy(() => createdUtcSchema)),
  likes: s.int(),
  retweets: s.int(),
  views: s.optional(s.lazy(() => viewsInternalSchema)),
  isReply: s.boolean(),
  parentTweetId: s.optional(s.lazy(() => parentTweetIdSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXRawMentionItemInternalSchema)),
  sentimentLabel: s.optional(
    s.lazy(() => sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema),
  ),
  _keysMap: {
    tweetId: "tweet_id",
    textSnippet: "text_snippet",
    createdUtc: "created_utc",
    isReply: "is_reply",
    parentTweetId: "parent_tweet_id",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
  },
};

export const xRawMentionItemInternalSchema: Schema<XRawMentionItem> = s.object<XRawMentionItem>(
  xRawMentionItemProperties,
  { additionalProperties: s.json() },
);

export const xRawMentionItemSchema: Schema<XRawMentionItem> = s.lazySchema(() =>
  s.object<XRawMentionItem>(
    {
      ...xRawMentionItemProperties,
      textSnippet: s.string().check(s.maxLength(280)),
      likes: s.int().check(s.gte(0)),
      retweets: s.int().check(s.gte(0)),
      views: s.optional(s.lazy(() => viewsSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
