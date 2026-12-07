import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * (Optional) Updates the file system's throughput mode. If you're not updating your throughput
 * mode, you don't need to provide this value in your request. If you are changing the
 * ThroughputMode to provisioned, you must also set a value for ProvisionedThroughputInMibps.
 */
export const ThroughputModeFileSystems201521RequestUpdateFileSystem = {
  Bursting: "bursting",
  Provisioned: "provisioned",
  Elastic: "elastic",
} as const;
export type ThroughputModeFileSystems201521RequestUpdateFileSystem =
  | (typeof ThroughputModeFileSystems201521RequestUpdateFileSystem)[keyof typeof ThroughputModeFileSystems201521RequestUpdateFileSystem]
  | (string & {});

export const throughputModeFileSystems201521RequestUpdateFileSystemSchema: EnumSchema<ThroughputModeFileSystems201521RequestUpdateFileSystem> =
  s.enumOf<ThroughputModeFileSystems201521RequestUpdateFileSystem>(
    ThroughputModeFileSystems201521RequestUpdateFileSystem,
  );
