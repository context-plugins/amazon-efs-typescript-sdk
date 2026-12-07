import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The performance mode of the file system. */
export const PerformanceMode = {
  GeneralPurpose: "generalPurpose",
  MaxIo: "maxIO",
} as const;
export type PerformanceMode = (typeof PerformanceMode)[keyof typeof PerformanceMode] | (string & {});

export const performanceModeSchema: EnumSchema<PerformanceMode> = s.enumOf<PerformanceMode>(PerformanceMode);
