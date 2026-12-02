import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Latest stored snapshot timestamp used by the pulse read model */
export type SnapshotAt = Date;

export const snapshotAtSchema: Schema<SnapshotAt> = s.of<SnapshotAt>(s.union([s.dateTime()]));
