import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Distinct subreddit count */
export type SubredditCount = number;

export const subredditCountSchema: Schema<SubredditCount> = s.of<SubredditCount>(s.union([s.int()]));
