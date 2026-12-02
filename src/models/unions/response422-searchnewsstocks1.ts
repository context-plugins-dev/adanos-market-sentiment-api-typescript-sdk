import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../http-validation-error.js";
import {
  invalidSearchParametersErrorSchema,
  type InvalidSearchParametersError,
} from "../invalid-search-parameters-error.js";

export type Response422Searchnewsstocks1 = InvalidSearchParametersError | HttpValidationError;

export const response422Searchnewsstocks1Schema: Schema<Response422Searchnewsstocks1> =
  s.of<Response422Searchnewsstocks1>(
    s.union([s.lazy(() => invalidSearchParametersErrorSchema), s.lazy(() => httpValidationErrorSchema)]),
  );
