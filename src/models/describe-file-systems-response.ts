import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileSystemDescriptionSchema, type FileSystemDescription } from "./file-system-description.js";

export type DescribeFileSystemsResponse = {
  /** Present if provided by caller in the request (String). */
  marker?: string;
  /** An array of file system descriptions. */
  fileSystems?: FileSystemDescription[];
  /**
   * Present if there are more file systems than returned in the response (String). You can use the
   * NextMarker in the subsequent request to fetch the descriptions.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFileSystemsResponseSchema: Schema<DescribeFileSystemsResponse> =
  s.object<DescribeFileSystemsResponse>(
    {
      marker: s.optional(s.string()),
      fileSystems: s.optional(s.array(s.lazy(() => fileSystemDescriptionSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        marker: "Marker",
        fileSystems: "FileSystems",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
