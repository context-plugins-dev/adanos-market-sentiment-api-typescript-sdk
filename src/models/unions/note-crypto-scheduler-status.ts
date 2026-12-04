import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Additional status information */
export type NoteCryptoSchedulerStatus = string;

export const noteCryptoSchedulerStatusSchema: Schema<NoteCryptoSchedulerStatus> =
  s.of<NoteCryptoSchedulerStatus>(s.union([s.string()]));
