import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { cryptoSchedulerStatusSchema, type CryptoSchedulerStatus } from "../crypto-scheduler-status.js";

export type Scheduler2 = CryptoSchedulerStatus;

export const scheduler2Schema: Schema<Scheduler2> = s.of<Scheduler2>(
  s.union([s.lazy(() => cryptoSchedulerStatusSchema)]),
);
