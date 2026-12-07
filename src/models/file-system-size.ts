import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileSystemSize = {
  /** The latest known metered size (in bytes) of data stored in the file system. */
  value: number;
  /**
   * The time at which the size of data, returned in the Value field, was determined. The value is
   * the integer number of seconds since 1970-01-01T00:00:00Z.
   */
  timestamp?: Date;
  /**
   * The latest known metered size (in bytes) of data stored in the Infrequent Access storage class.
   */
  valueInIa?: number;
  /** The latest known metered size (in bytes) of data stored in the Standard storage class. */
  valueInStandard?: number;
  /** The latest known metered size (in bytes) of data stored in the Archive storage class. */
  valueInArchive?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemSizeSchema: Schema<FileSystemSize> = s.object<FileSystemSize>(
  {
    value: s.int(),
    timestamp: s.optional(s.dateTime()),
    valueInIa: s.optional(s.int()),
    valueInStandard: s.optional(s.int()),
    valueInArchive: s.optional(s.int()),
    _keysMap: {
      value: "Value",
      timestamp: "Timestamp",
      valueInIa: "ValueInIA",
      valueInStandard: "ValueInStandard",
      valueInArchive: "ValueInArchive",
    },
  },
  { additionalProperties: s.json() },
);
