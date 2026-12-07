import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreationInfo = {
  /**
   * Specifies the POSIX user ID to apply to the RootDirectory. Accepts values from 0 to 2^32
   * (4294967295).
   */
  ownerUid: number;
  /**
   * Specifies the POSIX group ID to apply to the RootDirectory. Accepts values from 0 to 2^32
   * (4294967295).
   */
  ownerGid: number;
  /**
   * Specifies the POSIX permissions to apply to the RootDirectory, in the format of an octal number
   * representing the file's mode bits.
   */
  permissions: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creationInfoSchema: Schema<CreationInfo> = s.object<CreationInfo>(
  {
    ownerUid: s.int(),
    ownerGid: s.int(),
    permissions: s.string(),
    _keysMap: {
      ownerUid: "OwnerUid",
      ownerGid: "OwnerGid",
      permissions: "Permissions",
    },
  },
  { additionalProperties: s.json() },
);
