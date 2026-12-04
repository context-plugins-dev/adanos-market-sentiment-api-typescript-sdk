import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Company or fund name from resolved instrument metadata or the Legacy reference (null if
 * unavailable)
 */
export type CompanyNameNewsStockSentiment = string;

export const companyNameNewsStockSentimentSchema: Schema<CompanyNameNewsStockSentiment> =
  s.of<CompanyNameNewsStockSentiment>(s.union([s.string()]));
