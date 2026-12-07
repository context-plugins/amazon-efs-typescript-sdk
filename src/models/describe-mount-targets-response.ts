import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mountTargetDescriptionSchema, type MountTargetDescription } from "./mount-target-description.js";

export type DescribeMountTargetsResponse = {
  /** If the request included the Marker, the response returns that value in this field. */
  marker?: string;
  /** Returns the file system's mount targets as an array of MountTargetDescription objects. */
  mountTargets?: MountTargetDescription[];
  /**
   * If a value is present, there are more mount targets to return. In a subsequent request, you can
   * provide Marker in your request with this value to retrieve the next set of mount targets.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMountTargetsResponseSchema: Schema<DescribeMountTargetsResponse> =
  s.object<DescribeMountTargetsResponse>(
    {
      marker: s.optional(s.string()),
      mountTargets: s.optional(s.array(s.lazy(() => mountTargetDescriptionSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        marker: "Marker",
        mountTargets: "MountTargets",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
