import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Instrument Graph company name; the product name for an ETF */
export type CompanyNamePolymarketStockDetailResponse = string;

export const companyNamePolymarketStockDetailResponseSchema: Schema<CompanyNamePolymarketStockDetailResponse> =
  s.of<CompanyNamePolymarketStockDetailResponse>(s.union([s.string()]));
