import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { xTopAuthorInternalSchema, xTopAuthorSchema, type XTopAuthor } from "../xtop-author.js";

/**
 * Top X authors in the selected period with mentions, sentiment_score, buzz_score and deprecated
 * count alias
 */
export type TopAuthors = XTopAuthor[];

export const topAuthorsInternalSchema: Schema<TopAuthors> = s.of<TopAuthors>(
  s.union([s.array(s.lazy(() => xTopAuthorInternalSchema))]),
);

export const topAuthorsSchema: Schema<TopAuthors> = s.lazySchema(() =>
  s.of<TopAuthors>(s.union([s.array(s.lazy(() => xTopAuthorSchema)).check(s.maxLength(5))])),
);
