import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { cryptoSchedulerStatusSchema, type CryptoSchedulerStatus } from "../crypto-scheduler-status.js";

export type SchedulerCryptoHealthResponse = CryptoSchedulerStatus;

export const schedulerCryptoHealthResponseSchema: Schema<SchedulerCryptoHealthResponse> =
  s.of<SchedulerCryptoHealthResponse>(s.union([s.lazy(() => cryptoSchedulerStatusSchema)]));
