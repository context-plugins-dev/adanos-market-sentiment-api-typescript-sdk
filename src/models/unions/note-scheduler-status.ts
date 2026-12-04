import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Additional status information, for example why collection is not running */
export type NoteSchedulerStatus = string;

export const noteSchedulerStatusSchema: Schema<NoteSchedulerStatus> = s.of<NoteSchedulerStatus>(
  s.union([s.string()]),
);
