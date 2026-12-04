import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { schedulerStatusSchema, type SchedulerStatus } from "../scheduler-status.js";

/** Scheduler status information */
export type SchedulerHealthResponse = SchedulerStatus;

export const schedulerHealthResponseSchema: Schema<SchedulerHealthResponse> = s.of<SchedulerHealthResponse>(
  s.union([s.lazy(() => schedulerStatusSchema)]),
);
