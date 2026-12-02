import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** RoBERTa ONNX sentiment score when ensemble inference runs */
export type RobertaScore = number;

export const robertaScoreInternalSchema: Schema<RobertaScore> = s.of<RobertaScore>(s.union([s.float64()]));

export const robertaScoreSchema: Schema<RobertaScore> = s.lazySchema(() =>
  s.of<RobertaScore>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
