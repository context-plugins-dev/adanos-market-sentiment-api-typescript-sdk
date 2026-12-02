import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  cryptoTopMentionInternalSchema,
  cryptoTopMentionSchema,
  type CryptoTopMention,
} from "../crypto-top-mention.js";

/** Top explicit mentions from the selected period, ranked by engagement */
export type TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi = CryptoTopMention[];

export const topMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiInternalSchema: Schema<TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi> =
  s.of<TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi>(
    s.union([s.array(s.lazy(() => cryptoTopMentionInternalSchema))]),
  );

export const topMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiSchema: Schema<TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi> =
  s.lazySchema(() =>
    s.of<TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi>(
      s.union([s.array(s.lazy(() => cryptoTopMentionSchema))]),
    ),
  );
