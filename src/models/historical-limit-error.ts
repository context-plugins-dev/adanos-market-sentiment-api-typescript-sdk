import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  historicalLimitErrorDetail2Schema,
  type HistoricalLimitErrorDetail2,
} from "./historical-limit-error-detail2.js";

/** Error response for historical data limit exceeded (HTTP 403). */
export type HistoricalLimitError = {
  /** Structured error details */
  detail: HistoricalLimitErrorDetail2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalLimitErrorSchema: Schema<HistoricalLimitError> = s.object<HistoricalLimitError>(
  {
    detail: historicalLimitErrorDetail2Schema,
  },
  { additionalProperties: s.json() },
);
