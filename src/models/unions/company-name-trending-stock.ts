import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Company name (null if unknown) */
export type CompanyNameTrendingStock = string;

export const companyNameTrendingStockSchema: Schema<CompanyNameTrendingStock> =
  s.of<CompanyNameTrendingStock>(s.union([s.string()]));
