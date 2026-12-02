import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { schedulerStatusSchema, type SchedulerStatus } from "../scheduler-status.js";

/** Scheduler status information */
export type Scheduler1 = SchedulerStatus;

export const scheduler1Schema: Schema<Scheduler1> = s.of<Scheduler1>(
  s.union([s.lazy(() => schedulerStatusSchema)]),
);
