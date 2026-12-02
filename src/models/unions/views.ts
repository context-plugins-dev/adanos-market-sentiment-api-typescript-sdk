import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of views */
export type Views = number;

export const viewsInternalSchema: Schema<Views> = s.of<Views>(s.union([s.int()]));

export const viewsSchema: Schema<Views> = s.lazySchema(() => s.of<Views>(s.union([s.int().check(s.gte(0))])));
