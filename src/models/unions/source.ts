import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Optional source filter (strict canonical source id or known alias) */
export type Source = string;

export const sourceSchema: Schema<Source> = s.of<Source>(s.union([s.string()]));
