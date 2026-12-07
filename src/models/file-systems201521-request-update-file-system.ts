import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  throughputModeFileSystems201521RequestUpdateFileSystemSchema,
  type ThroughputModeFileSystems201521RequestUpdateFileSystem,
} from "./throughput-mode-file-systems201521-request-update-file-system.js";

export type FileSystems201521RequestUpdateFileSystem = {
  /**
   * (Optional) Updates the file system's throughput mode. If you're not updating your throughput
   * mode, you don't need to provide this value in your request. If you are changing the
   * ThroughputMode to provisioned, you must also set a value for ProvisionedThroughputInMibps.
   */
  throughputMode?: ThroughputModeFileSystems201521RequestUpdateFileSystem;
  /**
   * (Optional) The throughput, measured in mebibytes per second (MiBps), that you want to provision
   * for a file system that you're creating. Required if ThroughputMode is set to provisioned. Valid
   * values are 1-3414 MiBps, with the upper limit depending on Region. To increase this limit,
   * contact Amazon Web Services Support. For more information, see Amazon EFS quotas that you can
   * increase in the Amazon EFS User Guide.
   */
  provisionedThroughputInMibps?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystems201521RequestUpdateFileSystemSchema: Schema<FileSystems201521RequestUpdateFileSystem> =
  s.object<FileSystems201521RequestUpdateFileSystem>(
    {
      throughputMode: s.optional(s.lazy(() => throughputModeFileSystems201521RequestUpdateFileSystemSchema)),
      provisionedThroughputInMibps: s.optional(s.float64()),
      _keysMap: {
        throughputMode: "ThroughputMode",
        provisionedThroughputInMibps: "ProvisionedThroughputInMibps",
      },
    },
    { additionalProperties: s.json() },
  );
