import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorSchema, type Author } from "./unions/author.js";
import { commentIdSchema, type CommentId } from "./unions/comment-id.js";
import { postIdSchema, type PostId } from "./unions/post-id.js";
import {
  sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
  type SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi,
} from "./unions/sentiment-label-adanos-market-sentiment-api-documentation-news-stocks-api.js";
import {
  sentimentScore3InternalSchema,
  sentimentScore3Schema,
  type SentimentScore3,
} from "./unions/sentiment-score3.js";
import { subredditSchema, type Subreddit } from "./unions/subreddit.js";

/** Raw Reddit crypto mention row for one symbol. */
export type CryptoRawMentionItem = {
  /** Reddit post identifier */
  postId?: PostId;
  /** Reddit comment identifier when the mention comes from a comment */
  commentId?: CommentId;
  /** Source subreddit */
  subreddit?: Subreddit;
  /** Public Reddit author name, if scraped */
  author?: Author;
  /** Stored mention snippet (truncated at ingestion time) */
  textSnippet: string;
  /** UTC timestamp of creation (ISO 8601) */
  createdUtc: Date;
  /** Reddit score (upvotes) for this mention row */
  upvotes: number;
  /** Sentiment score (-1 to +1) */
  sentimentScore?: SentimentScore3;
  /** Sentiment label (positive/negative/neutral) */
  sentimentLabel?: SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Whether symbol context was inherited from the parent thread instead of directly mentioned */
  isInherited: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoRawMentionItemProperties: s.Shape<CryptoRawMentionItem> = {
  postId: s.optional(s.lazy(() => postIdSchema)),
  commentId: s.optional(s.lazy(() => commentIdSchema)),
  subreddit: s.optional(s.lazy(() => subredditSchema)),
  author: s.optional(s.lazy(() => authorSchema)),
  textSnippet: s.string(),
  createdUtc: s.dateTime(),
  upvotes: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore3InternalSchema)),
  sentimentLabel: s.optional(
    s.lazy(() => sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema),
  ),
  isInherited: s.boolean(),
  _keysMap: {
    postId: "post_id",
    commentId: "comment_id",
    textSnippet: "text_snippet",
    createdUtc: "created_utc",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
    isInherited: "is_inherited",
  },
};

export const cryptoRawMentionItemInternalSchema: Schema<CryptoRawMentionItem> =
  s.object<CryptoRawMentionItem>(cryptoRawMentionItemProperties, { additionalProperties: s.json() });

export const cryptoRawMentionItemSchema: Schema<CryptoRawMentionItem> = s.lazySchema(() =>
  s.object<CryptoRawMentionItem>(
    {
      ...cryptoRawMentionItemProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScore3Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
