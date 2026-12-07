import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the throughput mode for the file system. The mode can be bursting, provisioned, or
 * elastic. If you set ThroughputMode to provisioned, you must also set a value for
 * ProvisionedThroughputInMibps. After you create the file system, you can decrease your file
 * system's Provisioned throughput or change between the throughput modes, with certain time
 * restrictions. For more information, see Specifying throughput with provisioned mode in the Amazon
 * EFS User Guide. Default is bursting.
 */
export const ThroughputModeFileSystems201521Request = {
  Bursting: "bursting",
  Provisioned: "provisioned",
  Elastic: "elastic",
} as const;
export type ThroughputModeFileSystems201521Request =
  | (typeof ThroughputModeFileSystems201521Request)[keyof typeof ThroughputModeFileSystems201521Request]
  | (string & {});

export const throughputModeFileSystems201521RequestSchema: EnumSchema<ThroughputModeFileSystems201521Request> =
  s.enumOf<ThroughputModeFileSystems201521Request>(ThroughputModeFileSystems201521Request);
