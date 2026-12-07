import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The number of days after files were last accessed in primary storage (the Standard storage class)
 * at which to move them to Infrequent Access (IA) storage. Metadata operations such as listing the
 * contents of a directory don't count as file access events.
 */
export const TransitionToIa = {
  After7Days: "AFTER_7_DAYS",
  After14Days: "AFTER_14_DAYS",
  After30Days: "AFTER_30_DAYS",
  After60Days: "AFTER_60_DAYS",
  After90Days: "AFTER_90_DAYS",
  After1Day: "AFTER_1_DAY",
  After180Days: "AFTER_180_DAYS",
  After270Days: "AFTER_270_DAYS",
  After365Days: "AFTER_365_DAYS",
} as const;
export type TransitionToIa = (typeof TransitionToIa)[keyof typeof TransitionToIa] | (string & {});

export const transitionToIaSchema: EnumSchema<TransitionToIa> = s.enumOf<TransitionToIa>(TransitionToIa);
