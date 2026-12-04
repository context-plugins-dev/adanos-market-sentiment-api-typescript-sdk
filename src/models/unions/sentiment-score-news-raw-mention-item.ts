import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Sentiment score (-1 to +1) */
export type SentimentScoreNewsRawMentionItem = number;

export const sentimentScoreNewsRawMentionItemInternalSchema: Schema<SentimentScoreNewsRawMentionItem> =
  s.of<SentimentScoreNewsRawMentionItem>(s.union([s.float64()]));

export const sentimentScoreNewsRawMentionItemSchema: Schema<SentimentScoreNewsRawMentionItem> = s.lazySchema(
  () => s.of<SentimentScoreNewsRawMentionItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
