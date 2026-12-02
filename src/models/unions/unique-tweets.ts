import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of unique tweets (distinct tweet_id) */
export type UniqueTweets = number;

export const uniqueTweetsSchema: Schema<UniqueTweets> = s.of<UniqueTweets>(s.union([s.int()]));
