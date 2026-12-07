import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationOverwriteProtectionFileSystemsProtection201521RequestSchema,
  type ReplicationOverwriteProtectionFileSystemsProtection201521Request,
} from "./replication-overwrite-protection-file-systems-protection201521-request.js";

export type FileSystemsProtection201521Request = {
  /**
   * The status of the file system's replication overwrite protection. ENABLED – The file system
   * cannot be used as the destination file system in a replication configuration. The file system
   * is writeable. Replication overwrite protection is ENABLED by default. DISABLED – The file
   * system can be used as the destination file system in a replication configuration. The file
   * system is read-only and can only be modified by EFS replication. REPLICATING – The file system
   * is being used as the destination file system in a replication configuration. The file system is
   * read-only and is only modified only by EFS
   */
  replicationOverwriteProtection?: ReplicationOverwriteProtectionFileSystemsProtection201521Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemsProtection201521RequestSchema: Schema<FileSystemsProtection201521Request> =
  s.object<FileSystemsProtection201521Request>(
    {
      replicationOverwriteProtection: s.optional(
        s.lazy(() => replicationOverwriteProtectionFileSystemsProtection201521RequestSchema),
      ),
      _keysMap: {
        replicationOverwriteProtection: "ReplicationOverwriteProtection",
      },
    },
    { additionalProperties: s.json() },
  );
