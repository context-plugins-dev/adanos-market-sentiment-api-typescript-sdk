import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  historicalLimitErrorDetailVariantZalbkwSchema,
  type HistoricalLimitErrorDetailVariantZalbkw,
} from "./historical-limit-error-detail-variant-zalbkw.js";

/** Error response for historical data limit exceeded (HTTP 403). */
export type HistoricalLimitError = {
  /** Structured error details */
  detail: HistoricalLimitErrorDetailVariantZalbkw;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalLimitErrorSchema: Schema<HistoricalLimitError> = s.object<HistoricalLimitError>(
  {
    detail: historicalLimitErrorDetailVariantZalbkwSchema,
  },
  { additionalProperties: s.json() },
);
