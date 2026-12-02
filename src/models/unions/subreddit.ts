import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Source subreddit */
export type Subreddit = string;

export const subredditSchema: Schema<Subreddit> = s.of<Subreddit>(s.union([s.string()]));
