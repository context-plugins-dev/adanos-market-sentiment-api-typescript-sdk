import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  companyNameStockExplanationResponseSchema,
  type CompanyNameStockExplanationResponse,
} from "./unions/company-name-stock-explanation-response.js";
import { modelSchema, type Model } from "./unions/model.js";

/** AI-generated trend explanation for a stock. */
export type StockExplanationResponse = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  companyName?: CompanyNameStockExplanationResponse;
  /** AI-generated explanation of why this stock is trending */
  explanation: string;
  /** Whether the explanation was served from cache */
  cached: boolean;
  /** Timezone-aware UTC ISO timestamp when explanation was generated */
  generatedAt: string;
  /** LLM model used for generation */
  model?: Model;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stockExplanationResponseSchema: Schema<StockExplanationResponse> =
  s.object<StockExplanationResponse>(
    {
      ticker: s.string(),
      companyName: s.optional(s.lazy(() => companyNameStockExplanationResponseSchema)),
      explanation: s.string(),
      cached: s.boolean(),
      generatedAt: s.string(),
      model: s.optional(s.lazy(() => modelSchema)),
      _keysMap: {
        companyName: "company_name",
        generatedAt: "generated_at",
      },
    },
    { additionalProperties: s.json() },
  );
