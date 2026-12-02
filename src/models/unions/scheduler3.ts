import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { xSchedulerStatusSchema, type XSchedulerStatus } from "../xscheduler-status.js";

/** Data collection status */
export type Scheduler3 = XSchedulerStatus;

export const scheduler3Schema: Schema<Scheduler3> = s.of<Scheduler3>(
  s.union([s.lazy(() => xSchedulerStatusSchema)]),
);
