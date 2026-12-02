import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  newsSourceCountInternalSchema,
  newsSourceCountSchema,
  type NewsSourceCount,
} from "../news-source-count.js";

/** Top sources by mention count */
export type TopSources = NewsSourceCount[];

export const topSourcesInternalSchema: Schema<TopSources> = s.of<TopSources>(
  s.union([s.array(s.lazy(() => newsSourceCountInternalSchema))]),
);

export const topSourcesSchema: Schema<TopSources> = s.lazySchema(() =>
  s.of<TopSources>(s.union([s.array(s.lazy(() => newsSourceCountSchema))])),
);
