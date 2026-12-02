import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structured unsupported asset details */
export type UnsupportedAssetErrorDetail2 = {
  /** Machine-readable unsupported asset error code */
  errorCode: string;
  /** Human-readable unsupported asset message */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsupportedAssetErrorDetail2Schema: Schema<UnsupportedAssetErrorDetail2> =
  s.object<UnsupportedAssetErrorDetail2>(
    {
      errorCode: s.string(),
      message: s.string(),
      _keysMap: {
        errorCode: "error_code",
      },
    },
    { additionalProperties: s.json() },
  );
