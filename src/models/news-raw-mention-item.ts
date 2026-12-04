import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { articleIdSchema, type ArticleId } from "./unions/article-id.js";
import { authorSchema, type Author } from "./unions/author.js";
import { createdUtcSchema, type CreatedUtc } from "./unions/created-utc.js";
import {
  sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema,
  type SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi,
} from "./unions/sentiment-label-adanos-market-sentiment-api-documentation-news-stocks-api.js";
import {
  sentimentScoreNewsRawMentionItemInternalSchema,
  sentimentScoreNewsRawMentionItemSchema,
  type SentimentScoreNewsRawMentionItem,
} from "./unions/sentiment-score-news-raw-mention-item.js";
import { summarySchema, type Summary } from "./unions/summary.js";
import { titleSchema, type Title } from "./unions/title.js";
import { urlSchema, type Url } from "./unions/url.js";

/** Raw news mention row for one stock ticker. */
export type NewsRawMentionItem = {
  /** Article identifier when available */
  articleId?: ArticleId;
  /** Source publication identifier */
  source: string;
  /** Article URL */
  url?: Url;
  /** Article title */
  title?: Title;
  /** Article summary */
  summary?: Summary;
  /** Stored article snippet (truncated at ingestion time) */
  textSnippet: string;
  /** Public article author/byline when available */
  author?: Author;
  /** ISO timestamp of creation when available */
  createdUtc?: CreatedUtc;
  /** Sentiment score (-1 to +1) */
  sentimentScore?: SentimentScoreNewsRawMentionItem;
  /** Sentiment label (positive/negative/neutral) */
  sentimentLabel?: SentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsRawMentionItemProperties: s.Shape<NewsRawMentionItem> = {
  articleId: s.optional(s.lazy(() => articleIdSchema)),
  source: s.string(),
  url: s.optional(s.lazy(() => urlSchema)),
  title: s.optional(s.lazy(() => titleSchema)),
  summary: s.optional(s.lazy(() => summarySchema)),
  textSnippet: s.string(),
  author: s.optional(s.lazy(() => authorSchema)),
  createdUtc: s.optional(s.lazy(() => createdUtcSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsRawMentionItemInternalSchema)),
  sentimentLabel: s.optional(
    s.lazy(() => sentimentLabelAdanosMarketSentimentApiDocumentationNewsStocksApiSchema),
  ),
  _keysMap: {
    articleId: "article_id",
    textSnippet: "text_snippet",
    createdUtc: "created_utc",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
  },
};

export const newsRawMentionItemInternalSchema: Schema<NewsRawMentionItem> = s.object<NewsRawMentionItem>(
  newsRawMentionItemProperties,
  { additionalProperties: s.json() },
);

export const newsRawMentionItemSchema: Schema<NewsRawMentionItem> = s.lazySchema(() =>
  s.object<NewsRawMentionItem>(
    {
      ...newsRawMentionItemProperties,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
