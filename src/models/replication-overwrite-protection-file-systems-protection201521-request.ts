import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the file system's replication overwrite protection. ENABLED – The file system
 * cannot be used as the destination file system in a replication configuration. The file system is
 * writeable. Replication overwrite protection is ENABLED by default. DISABLED – The file system can
 * be used as the destination file system in a replication configuration. The file system is
 * read-only and can only be modified by EFS replication. REPLICATING – The file system is being
 * used as the destination file system in a replication configuration. The file system is read-only
 * and is only modified only by EFS
 */
export const ReplicationOverwriteProtectionFileSystemsProtection201521Request = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Replicating: "REPLICATING",
} as const;
export type ReplicationOverwriteProtectionFileSystemsProtection201521Request =
  | (typeof ReplicationOverwriteProtectionFileSystemsProtection201521Request)[keyof typeof ReplicationOverwriteProtectionFileSystemsProtection201521Request]
  | (string & {});

export const replicationOverwriteProtectionFileSystemsProtection201521RequestSchema: EnumSchema<ReplicationOverwriteProtectionFileSystemsProtection201521Request> =
  s.enumOf<ReplicationOverwriteProtectionFileSystemsProtection201521Request>(
    ReplicationOverwriteProtectionFileSystemsProtection201521Request,
  );
