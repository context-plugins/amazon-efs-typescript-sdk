import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type DescribeTagsResponse = {
  /** If the request included a Marker, the response returns that value in this field. */
  marker?: string;
  /** Returns tags associated with the file system as an array of Tag objects. */
  tags: Tag[];
  /**
   * If a value is present, there are more tags to return. In a subsequent request, you can provide
   * the value of NextMarker as the value of the Marker parameter in your next request to retrieve
   * the next set of tags.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTagsResponseSchema: Schema<DescribeTagsResponse> = s.object<DescribeTagsResponse>(
  {
    marker: s.optional(s.string()),
    tags: s.array(s.lazy(() => tagSchema)),
    nextMarker: s.optional(s.string()),
    _keysMap: {
      marker: "Marker",
      tags: "Tags",
      nextMarker: "NextMarker",
    },
  },
  { additionalProperties: s.json() },
);
