import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct1InternalSchema, bearishPct1Schema, type BearishPct1 } from "./unions/bearish-pct1.js";
import { bullishPct1InternalSchema, bullishPct1Schema, type BullishPct1 } from "./unions/bullish-pct1.js";
import { buzzScore4InternalSchema, buzzScore4Schema, type BuzzScore4 } from "./unions/buzz-score4.js";
import { companyName1Schema, type CompanyName1 } from "./unions/company-name1.js";
import { dailyTrendInternalSchema, dailyTrendSchema, type DailyTrend } from "./unions/daily-trend.js";
import { mentionsSchema, type Mentions } from "./unions/mentions.js";
import { negativeCountSchema, type NegativeCount } from "./unions/negative-count.js";
import { neutralCountSchema, type NeutralCount } from "./unions/neutral-count.js";
import { periodDaysSchema, type PeriodDays } from "./unions/period-days.js";
import { positiveCountSchema, type PositiveCount } from "./unions/positive-count.js";
import {
  sentimentScore5InternalSchema,
  sentimentScore5Schema,
  type SentimentScore5,
} from "./unions/sentiment-score5.js";
import { sourceCountSchema, type SourceCount } from "./unions/source-count.js";
import { topMentionsInternalSchema, topMentionsSchema, type TopMentions } from "./unions/top-mentions.js";
import { topSourcesInternalSchema, topSourcesSchema, type TopSources } from "./unions/top-sources.js";
import {
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";

/** Detailed sentiment analysis for a specific stock ticker from news mentions. */
export type NewsStockSentiment = {
  /** Stock ticker symbol */
  ticker: string;
  /**
   * Company or fund name from resolved instrument metadata or the Legacy reference (null if
   * unavailable)
   */
  companyName?: CompanyName1;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   */
  found: boolean;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore?: BuzzScore4;
  /** Total mentions in the selected period */
  mentions?: Mentions;
  /** Average sentiment score (-1 bearish to +1 bullish) */
  sentimentScore?: SentimentScore5;
  /**
   * Deprecated. Prefer bullish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  positiveCount?: PositiveCount;
  /**
   * Deprecated. Prefer bearish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  negativeCount?: NegativeCount;
  /**
   * Deprecated. Prefer bullish_pct, bearish_pct and mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  neutralCount?: NeutralCount;
  /** Number of sources with mentions */
  sourceCount?: SourceCount;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPct1;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPct1;
  /** Analysis period in days */
  periodDays?: PeriodDays;
  /** Top sources by mention count */
  topSources?: TopSources;
  /** Daily mention breakdown for the selected period, with sentiment and buzz_score */
  dailyTrend?: DailyTrend;
  /** Top news mentions from the selected period, ranked by recency */
  topMentions?: TopMentions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsStockSentimentProperties: s.Shape<NewsStockSentiment> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyName1Schema)),
  found: s.boolean(),
  buzzScore: s.optional(s.lazy(() => buzzScore4InternalSchema)),
  mentions: s.optional(s.lazy(() => mentionsSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore5InternalSchema)),
  positiveCount: s.optional(s.lazy(() => positiveCountSchema)),
  negativeCount: s.optional(s.lazy(() => negativeCountSchema)),
  neutralCount: s.optional(s.lazy(() => neutralCountSchema)),
  sourceCount: s.optional(s.lazy(() => sourceCountSchema)),
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct1InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct1InternalSchema)),
  periodDays: s.optional(s.lazy(() => periodDaysSchema)),
  topSources: s.optional(s.lazy(() => topSourcesInternalSchema)),
  dailyTrend: s.optional(s.lazy(() => dailyTrendInternalSchema)),
  topMentions: s.optional(s.lazy(() => topMentionsInternalSchema)),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    sourceCount: "source_count",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    periodDays: "period_days",
    topSources: "top_sources",
    dailyTrend: "daily_trend",
    topMentions: "top_mentions",
  },
};

export const newsStockSentimentInternalSchema: Schema<NewsStockSentiment> = s.object<NewsStockSentiment>(
  newsStockSentimentProperties,
  { additionalProperties: s.json() },
);

export const newsStockSentimentSchema: Schema<NewsStockSentiment> = s.lazySchema(() =>
  s.object<NewsStockSentiment>(
    {
      ...newsStockSentimentProperties,
      buzzScore: s.optional(s.lazy(() => buzzScore4Schema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScore5Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct1Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct1Schema)),
      topSources: s.optional(s.lazy(() => topSourcesSchema)),
      dailyTrend: s.optional(s.lazy(() => dailyTrendSchema)),
      topMentions: s.optional(s.lazy(() => topMentionsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
