import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationToCreateSchema, type DestinationToCreate } from "./destination-to-create.js";

export type FileSystemsReplicationConfiguration201521Request = {
  /**
   * An array of destination configuration objects. Only one destination configuration object is
   * supported.
   */
  destinations: DestinationToCreate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemsReplicationConfiguration201521RequestSchema: Schema<FileSystemsReplicationConfiguration201521Request> =
  s.object<FileSystemsReplicationConfiguration201521Request>(
    {
      destinations: s.array(s.lazy(() => destinationToCreateSchema)),
      _keysMap: {
        destinations: "Destinations",
      },
    },
    { additionalProperties: s.json() },
  );
