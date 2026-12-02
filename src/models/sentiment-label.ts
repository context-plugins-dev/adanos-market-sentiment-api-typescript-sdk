import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Adanos three-class sentiment label, matching top_mentions payloads */
export const SentimentLabel = {
  Positive: "positive",
  Neutral: "neutral",
  Negative: "negative",
} as const;
export type SentimentLabel = (typeof SentimentLabel)[keyof typeof SentimentLabel] | (string & {});

export const sentimentLabelSchema: EnumSchema<SentimentLabel> = s.enumOf<SentimentLabel>(SentimentLabel);
