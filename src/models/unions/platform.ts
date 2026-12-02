import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Platform identifier */
export type Platform = string;

export const platformSchema: Schema<Platform> = s.of<Platform>(s.union([s.string()]));
