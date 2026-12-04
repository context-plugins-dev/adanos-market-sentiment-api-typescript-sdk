import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Sentiment score (-1 to +1) */
export type SentimentScoreXRawMentionItem = number;

export const sentimentScoreXRawMentionItemInternalSchema: Schema<SentimentScoreXRawMentionItem> =
  s.of<SentimentScoreXRawMentionItem>(s.union([s.float64()]));

export const sentimentScoreXRawMentionItemSchema: Schema<SentimentScoreXRawMentionItem> = s.lazySchema(() =>
  s.of<SentimentScoreXRawMentionItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
