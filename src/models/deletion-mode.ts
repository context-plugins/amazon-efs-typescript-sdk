import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeletionMode = {
  AllConfigurations: "ALL_CONFIGURATIONS",
  LocalConfigurationOnly: "LOCAL_CONFIGURATION_ONLY",
} as const;
export type DeletionMode = (typeof DeletionMode)[keyof typeof DeletionMode] | (string & {});

export const deletionModeSchema: EnumSchema<DeletionMode> = s.enumOf<DeletionMode>(DeletionMode);
