import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreXTopAuthorInternalSchema,
  buzzScoreXTopAuthorSchema,
  type BuzzScoreXTopAuthor,
} from "./unions/buzz-score-xtop-author.js";
import {
  sentimentScoreXTopAuthorInternalSchema,
  sentimentScoreXTopAuthorSchema,
  type SentimentScoreXTopAuthor,
} from "./unions/sentiment-score-xtop-author.js";

/** X author contributor metrics for a stock detail response. */
export type XTopAuthor = {
  /** Public X/Twitter username */
  author: string;
  /** Tweet mentions by this author in the selected period */
  mentions: number;
  /** Average sentiment score for this author's mentions in the selected period */
  sentimentScore?: SentimentScoreXTopAuthor;
  /** Contributor-level buzz score for this author in the selected period */
  buzzScore?: BuzzScoreXTopAuthor;
  /**
   * Deprecated alias for mentions. Use mentions instead.
   *
   * @deprecated
   */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xTopAuthorProperties: s.Shape<XTopAuthor> = {
  author: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreXTopAuthorInternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScoreXTopAuthorInternalSchema)),
  count: s.int(),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
  },
};

export const xTopAuthorInternalSchema: Schema<XTopAuthor> = s.object<XTopAuthor>(xTopAuthorProperties, {
  additionalProperties: s.json(),
});

export const xTopAuthorSchema: Schema<XTopAuthor> = s.lazySchema(() =>
  s.object<XTopAuthor>(
    {
      ...xTopAuthorProperties,
      mentions: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreXTopAuthorSchema)),
      buzzScore: s.optional(s.lazy(() => buzzScoreXTopAuthorSchema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
