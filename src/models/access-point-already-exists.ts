import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessPointAlreadyExists = {
  errorCode: string;
  message?: string;
  accessPointId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPointAlreadyExistsSchema: Schema<AccessPointAlreadyExists> =
  s.object<AccessPointAlreadyExists>(
    {
      errorCode: s.string(),
      message: s.optional(s.string()),
      accessPointId: s.string(),
      _keysMap: {
        errorCode: "ErrorCode",
        message: "Message",
        accessPointId: "AccessPointId",
      },
    },
    { additionalProperties: s.json() },
  );
