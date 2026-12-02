import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Top mention item from news. */
export type NewsTopMention = {
  /** Excerpt from the mention */
  textSnippet: string;
  /** Sentiment score (-1 to +1) */
  sentimentScore: number;
  /** Sentiment label (positive/negative/neutral) */
  sentimentLabel: string;
  /** Source publication identifier */
  source: string;
  /** ISO timestamp of creation */
  createdUtc: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsTopMentionProperties: s.Shape<NewsTopMention> = {
  textSnippet: s.string(),
  sentimentScore: s.float64(),
  sentimentLabel: s.string(),
  source: s.string(),
  createdUtc: s.string(),
  _keysMap: {
    textSnippet: "text_snippet",
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
    createdUtc: "created_utc",
  },
};

export const newsTopMentionInternalSchema: Schema<NewsTopMention> = s.object<NewsTopMention>(
  newsTopMentionProperties,
  { additionalProperties: s.json() },
);

export const newsTopMentionSchema: Schema<NewsTopMention> = s.lazySchema(() =>
  s.object<NewsTopMention>(
    {
      ...newsTopMentionProperties,
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
