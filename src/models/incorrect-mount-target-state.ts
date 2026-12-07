import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncorrectMountTargetState = {
  errorCode: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incorrectMountTargetStateSchema: Schema<IncorrectMountTargetState> =
  s.object<IncorrectMountTargetState>(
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
