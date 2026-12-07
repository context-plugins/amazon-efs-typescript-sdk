import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationOverwriteProtectionSchema,
  type ReplicationOverwriteProtection,
} from "./replication-overwrite-protection.js";

export type FileSystemProtectionDescription = {
  /**
   * The status of the file system's replication overwrite protection. ENABLED – The file system
   * cannot be used as the destination file system in a replication configuration. The file system
   * is writeable. Replication overwrite protection is ENABLED by default. DISABLED – The file
   * system can be used as the destination file system in a replication configuration. The file
   * system is read-only and can only be modified by EFS replication. REPLICATING – The file system
   * is being used as the destination file system in a replication configuration. The file system is
   * read-only and is modified only by EFS repl
   */
  replicationOverwriteProtection?: ReplicationOverwriteProtection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemProtectionDescriptionSchema: Schema<FileSystemProtectionDescription> =
  s.object<FileSystemProtectionDescription>(
    {
      replicationOverwriteProtection: s.optional(s.lazy(() => replicationOverwriteProtectionSchema)),
      _keysMap: {
        replicationOverwriteProtection: "ReplicationOverwriteProtection",
      },
    },
    { additionalProperties: s.json() },
  );
