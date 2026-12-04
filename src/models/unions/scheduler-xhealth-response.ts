import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { xSchedulerStatusSchema, type XSchedulerStatus } from "../xscheduler-status.js";

/** Data collection status */
export type SchedulerXHealthResponse = XSchedulerStatus;

export const schedulerXHealthResponseSchema: Schema<SchedulerXHealthResponse> =
  s.of<SchedulerXHealthResponse>(s.union([s.lazy(() => xSchedulerStatusSchema)]));
