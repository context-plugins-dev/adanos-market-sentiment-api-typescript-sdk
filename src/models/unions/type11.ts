import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { typeSchema, type Type } from "../type.js";

/** Filter by asset type. Omit or use 'all' for all assets. */
export type Type11 = Type;

export const type11Schema: Schema<Type11> = s.of<Type11>(s.union([s.lazy(() => typeSchema)]));
