import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalServerError = {
  errorCode: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServerErrorSchema: Schema<InternalServerError> = s.object<InternalServerError>(
  {
    errorCode: s.string(),
    message: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
