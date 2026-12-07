import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The performance mode of the file system. We recommend generalPurpose performance mode for all
 * file systems. File systems using the maxIO performance mode can scale to higher levels of
 * aggregate throughput and operations per second with a tradeoff of slightly higher latencies for
 * most file operations. The performance mode can't be changed after the file system has been
 * created. The maxIO mode is not supported on One Zone file systems. Due to the higher
 * per-operation latencies with Max I/O, we recommend using General Purpose performance mode for all
 * file systems. Default is generalPurpose.
 */
export const PerformanceModeFileSystems201521Request = {
  GeneralPurpose: "generalPurpose",
  MaxIo: "maxIO",
} as const;
export type PerformanceModeFileSystems201521Request =
  | (typeof PerformanceModeFileSystems201521Request)[keyof typeof PerformanceModeFileSystems201521Request]
  | (string & {});

export const performanceModeFileSystems201521RequestSchema: EnumSchema<PerformanceModeFileSystems201521Request> =
  s.enumOf<PerformanceModeFileSystems201521Request>(PerformanceModeFileSystems201521Request);
