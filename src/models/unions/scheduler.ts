import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  polymarketSchedulerStatusSchema,
  type PolymarketSchedulerStatus,
} from "../polymarket-scheduler-status.js";

/** Polymarket worker status */
export type Scheduler = PolymarketSchedulerStatus;

export const schedulerSchema: Schema<Scheduler> = s.of<Scheduler>(
  s.union([s.lazy(() => polymarketSchedulerStatusSchema)]),
);
