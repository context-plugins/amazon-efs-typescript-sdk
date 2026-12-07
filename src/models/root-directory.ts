import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creationInfoSchema, type CreationInfo } from "./creation-info.js";

export type RootDirectory = {
  /**
   * Specifies the path on the EFS file system to expose as the root directory to NFS clients using
   * the access point to access the EFS file system. A path can have up to four subdirectories. If
   * the specified path does not exist, you are required to provide the CreationInfo.
   */
  path?: string;
  creationInfo?: CreationInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootDirectorySchema: Schema<RootDirectory> = s.object<RootDirectory>(
  {
    path: s.optional(s.string()),
    creationInfo: s.optional(s.lazy(() => creationInfoSchema)),
    _keysMap: {
      path: "Path",
      creationInfo: "CreationInfo",
    },
  },
  { additionalProperties: s.json() },
);
