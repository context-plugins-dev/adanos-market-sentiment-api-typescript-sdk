import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Contributor-level buzz score for this author in the selected period */
export type BuzzScoreXTopAuthor = number;

export const buzzScoreXTopAuthorInternalSchema: Schema<BuzzScoreXTopAuthor> = s.of<BuzzScoreXTopAuthor>(
  s.union([s.float64()]),
);

export const buzzScoreXTopAuthorSchema: Schema<BuzzScoreXTopAuthor> = s.lazySchema(() =>
  s.of<BuzzScoreXTopAuthor>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
