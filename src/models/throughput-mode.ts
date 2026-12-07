import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Displays the file system's throughput mode. For more information, see Throughput modes in the
 * Amazon EFS User Guide.
 */
export const ThroughputMode = {
  Bursting: "bursting",
  Provisioned: "provisioned",
  Elastic: "elastic",
} as const;
export type ThroughputMode = (typeof ThroughputMode)[keyof typeof ThroughputMode] | (string & {});

export const throughputModeSchema: EnumSchema<ThroughputMode> = s.enumOf<ThroughputMode>(ThroughputMode);
