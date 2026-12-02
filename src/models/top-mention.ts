import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Top mention by upvotes. */
export type TopMention = {
  /** Clean Reddit paragraph around the detected ticker mention (up to 500 chars) */
  textSnippet: string;
  /** Sentiment score (-1 to +1) */
  sentimentScore: number;
  /** Sentiment label (positive/negative/neutral) */
  sentimentLabel: string;
  /** Number of upvotes */
  upvotes: number;
  /** Source subreddit */
  subreddit: string;
  /** UTC timestamp of creation (ISO 8601) */
  createdUtc: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topMentionProperties: s.Shape<TopMention> = {
  textSnippet: s.string(),
  sentimentScore: s.float64(),
  sentimentLabel: s.string(),
  upvotes: s.int(),
  subreddit: s.string(),
  createdUtc: s.dateTime(),
  _keysMap: {
    textSnippet: "text_snippet",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
    createdUtc: "created_utc",
  },
};

export const topMentionInternalSchema: Schema<TopMention> = s.object<TopMention>(topMentionProperties, {
  additionalProperties: s.json(),
});

export const topMentionSchema: Schema<TopMention> = s.lazySchema(() =>
  s.object<TopMention>(
    {
      ...topMentionProperties,
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
