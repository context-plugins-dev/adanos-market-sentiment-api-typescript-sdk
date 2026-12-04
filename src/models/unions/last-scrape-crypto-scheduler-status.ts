import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Last scrape timestamp */
export type LastScrapeCryptoSchedulerStatus = string;

export const lastScrapeCryptoSchedulerStatusSchema: Schema<LastScrapeCryptoSchedulerStatus> =
  s.of<LastScrapeCryptoSchedulerStatus>(s.union([s.string()]));
