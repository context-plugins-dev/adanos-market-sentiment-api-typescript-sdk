import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sentimentComponentsSentimentAnalyzeResponseInternalSchema,
  sentimentComponentsSentimentAnalyzeResponseSchema,
  type SentimentComponentsSentimentAnalyzeResponse,
} from "./sentiment-components-sentiment-analyze-response.js";
import { sentimentLabelSchema, type SentimentLabel } from "./sentiment-label.js";

/** Direct text sentiment analysis response. */
export type SentimentAnalyzeResponse = {
  /** Normalized input text that was analyzed */
  text: string;
  /** -1.0 bearish to +1.0 bullish */
  sentimentScore: number;
  /** Adanos three-class sentiment label, matching top_mentions payloads */
  sentimentLabel: SentimentLabel;
  /** Whitelisted finance sentiment engine components */
  components: SentimentComponentsSentimentAnalyzeResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sentimentAnalyzeResponseProperties: s.Shape<SentimentAnalyzeResponse> = {
  text: s.string(),
  sentimentScore: s.float64(),
  sentimentLabel: sentimentLabelSchema,
  components: sentimentComponentsSentimentAnalyzeResponseInternalSchema,
  _keysMap: {
    sentimentScore: "sentiment_score",
    sentimentLabel: "sentiment_label",
  },
};

export const sentimentAnalyzeResponseInternalSchema: Schema<SentimentAnalyzeResponse> =
  s.object<SentimentAnalyzeResponse>(sentimentAnalyzeResponseProperties, { additionalProperties: s.json() });

export const sentimentAnalyzeResponseSchema: Schema<SentimentAnalyzeResponse> = s.lazySchema(() =>
  s.object<SentimentAnalyzeResponse>(
    {
      ...sentimentAnalyzeResponseProperties,
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      components: sentimentComponentsSentimentAnalyzeResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
