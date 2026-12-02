import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct1InternalSchema, bearishPct1Schema, type BearishPct1 } from "./unions/bearish-pct1.js";
import { bullishPct1InternalSchema, bullishPct1Schema, type BullishPct1 } from "./unions/bullish-pct1.js";
import { buzzScore4InternalSchema, buzzScore4Schema, type BuzzScore4 } from "./unions/buzz-score4.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScore4InternalSchema,
  sentimentScore4Schema,
  type SentimentScore4,
} from "./unions/sentiment-score4.js";
import { trend21Schema, type Trend21 } from "./unions/trend21.js";

/** Individual stock in news comparison. */
export type NewsCompareStockItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company or fund name from resolved instrument metadata or the Legacy reference */
  companyName?: CompanyName;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore: BuzzScore4;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today). Null when no qualifying news data exists.
   */
  trend?: Trend21;
  /** Total mentions in period */
  mentions: number;
  /** Number of distinct news sources with mentions in period */
  sourceCount: number;
  /** Average sentiment (-1 to +1, null if no mentions) */
  sentimentScore?: SentimentScore4;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPct1;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPct1;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Empty when no qualifying data exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsCompareStockItemProperties: s.Shape<NewsCompareStockItem> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScore4InternalSchema,
  trend: s.optional(s.lazy(() => trend21Schema)),
  mentions: s.int(),
  sourceCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore4InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct1InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct1InternalSchema)),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sourceCount: "source_count",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    trendHistory: "trend_history",
  },
};

export const newsCompareStockItemInternalSchema: Schema<NewsCompareStockItem> =
  s.object<NewsCompareStockItem>(newsCompareStockItemProperties, { additionalProperties: s.json() });

export const newsCompareStockItemSchema: Schema<NewsCompareStockItem> = s.lazySchema(() =>
  s.object<NewsCompareStockItem>(
    {
      ...newsCompareStockItemProperties,
      buzzScore: buzzScore4Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore4Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct1Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct1Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
