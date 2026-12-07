import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The number of days after files were last accessed in primary storage (the Standard storage class)
 * at which to move them to Archive storage. Metadata operations such as listing the contents of a
 * directory don't count as file access events.
 */
export const TransitionToArchive = {
  After1Day: "AFTER_1_DAY",
  After7Days: "AFTER_7_DAYS",
  After14Days: "AFTER_14_DAYS",
  After30Days: "AFTER_30_DAYS",
  After60Days: "AFTER_60_DAYS",
  After90Days: "AFTER_90_DAYS",
  After180Days: "AFTER_180_DAYS",
  After270Days: "AFTER_270_DAYS",
  After365Days: "AFTER_365_DAYS",
} as const;
export type TransitionToArchive =
  | (typeof TransitionToArchive)[keyof typeof TransitionToArchive]
  | (string & {});

export const transitionToArchiveSchema: EnumSchema<TransitionToArchive> =
  s.enumOf<TransitionToArchive>(TransitionToArchive);
