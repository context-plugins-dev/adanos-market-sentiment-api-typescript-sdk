import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Sentiment score (-1 to +1) */
export type SentimentScoreCryptoRawMentionItem = number;

export const sentimentScoreCryptoRawMentionItemInternalSchema: Schema<SentimentScoreCryptoRawMentionItem> =
  s.of<SentimentScoreCryptoRawMentionItem>(s.union([s.float64()]));

export const sentimentScoreCryptoRawMentionItemSchema: Schema<SentimentScoreCryptoRawMentionItem> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoRawMentionItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
