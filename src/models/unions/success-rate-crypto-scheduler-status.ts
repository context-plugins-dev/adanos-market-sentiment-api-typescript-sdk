import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Success ratio */
export type SuccessRateCryptoSchedulerStatus = number;

export const successRateCryptoSchedulerStatusSchema: Schema<SuccessRateCryptoSchedulerStatus> =
  s.of<SuccessRateCryptoSchedulerStatus>(s.union([s.float64()]));
