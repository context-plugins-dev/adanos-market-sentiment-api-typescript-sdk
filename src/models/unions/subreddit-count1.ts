import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of subreddits with mentions */
export type SubredditCount1 = number;

export const subredditCount1Schema: Schema<SubredditCount1> = s.of<SubredditCount1>(s.union([s.int()]));
