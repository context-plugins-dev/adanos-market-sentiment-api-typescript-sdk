import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Additional status info (e.g., worker crash warning) */
export type NoteXSchedulerStatus = string;

export const noteXSchedulerStatusSchema: Schema<NoteXSchedulerStatus> = s.of<NoteXSchedulerStatus>(
  s.union([s.string()]),
);
