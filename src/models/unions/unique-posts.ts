import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Distinct post count */
export type UniquePosts = number;

export const uniquePostsSchema: Schema<UniquePosts> = s.of<UniquePosts>(s.union([s.int()]));
