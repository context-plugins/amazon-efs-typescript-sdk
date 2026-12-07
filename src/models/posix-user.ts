import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PosixUser = {
  /** The POSIX user ID used for all file system operations using this access point. */
  uid: number;
  /** The POSIX group ID used for all file system operations using this access point. */
  gid: number;
  /** Secondary POSIX group IDs used for all file system operations using this access point. */
  secondaryGids?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const posixUserSchema: Schema<PosixUser> = s.object<PosixUser>(
  {
    uid: s.int(),
    gid: s.int(),
    secondaryGids: s.optional(s.array(s.int())),
    _keysMap: {
      uid: "Uid",
      gid: "Gid",
      secondaryGids: "SecondaryGids",
    },
  },
  { additionalProperties: s.json() },
);
