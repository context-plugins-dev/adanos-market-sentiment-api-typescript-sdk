import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Company name */
export type CompanyNameStockExplanationResponse = string;

export const companyNameStockExplanationResponseSchema: Schema<CompanyNameStockExplanationResponse> =
  s.of<CompanyNameStockExplanationResponse>(s.union([s.string()]));
