import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structured error detail for unsupported search query parameters. */
export type InvalidSearchParametersErrorDetail = {
  /** Error type identifier */
  error: string;
  /** Human-readable error message */
  message: string;
  /** Search query parameters that are not supported */
  unsupportedParameters: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidSearchParametersErrorDetailSchema: Schema<InvalidSearchParametersErrorDetail> =
  s.object<InvalidSearchParametersErrorDetail>(
    {
      error: s.string(),
      message: s.string(),
      unsupportedParameters: s.array(s.string()),
      _keysMap: {
        unsupportedParameters: "unsupported_parameters",
      },
    },
    { additionalProperties: s.json() },
  );
