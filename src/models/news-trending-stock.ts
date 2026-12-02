import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trend1Schema, type Trend1 } from "./trend1.js";
import { companyName1Schema, type CompanyName1 } from "./unions/company-name1.js";

/** Trending stock with buzz metrics from news sources. */
export type NewsTrendingStock = {
  /** Stock ticker symbol */
  ticker: string;
  /**
   * Company or fund name from resolved instrument metadata or the Legacy reference (null if
   * unavailable)
   */
  companyName?: CompanyName1;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore: number;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend: Trend1;
  /** Total number of mentions */
  mentions: number;
  /** Number of distinct news sources with mentions */
  sourceCount: number;
  /** Average sentiment score (-1 bearish to +1 bullish) */
  sentimentScore: number;
  /** Percentage of bullish mentions */
  bullishPct: number;
  /** Percentage of bearish mentions */
  bearishPct: number;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values. Values 0-100.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsTrendingStockProperties: s.Shape<NewsTrendingStock> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyName1Schema)),
  buzzScore: s.float64(),
  trend: trend1Schema,
  mentions: s.int(),
  sourceCount: s.int(),
  sentimentScore: s.float64(),
  bullishPct: s.int(),
  bearishPct: s.int(),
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

export const newsTrendingStockInternalSchema: Schema<NewsTrendingStock> = s.object<NewsTrendingStock>(
  newsTrendingStockProperties,
  { additionalProperties: s.json() },
);

export const newsTrendingStockSchema: Schema<NewsTrendingStock> = s.lazySchema(() =>
  s.object<NewsTrendingStock>(
    {
      ...newsTrendingStockProperties,
      buzzScore: s.float64().check(s.gte(0), s.lte(100)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
    },
    { additionalProperties: s.json() },
  ),
);
