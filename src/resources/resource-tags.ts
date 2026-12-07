import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { accessPointNotFoundSchema, type AccessPointNotFound } from "../models/access-point-not-found.js";
import { badRequestSchema, type BadRequest } from "../models/bad-request.js";
import { internalServerErrorSchema, type InternalServerError } from "../models/internal-server-error.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  resourceTags201521RequestSchema,
  type ResourceTags201521Request,
} from "../models/resource-tags201521-request.js";
import type { Servers } from "../servers.js";

export class ResourceTags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all tags for a top-level EFS resource. You must provide the ID of the resource that you
   * want to retrieve the tags for. This operation requires permissions for the
   * elasticfilesystem:DescribeAccessPoints action.
   *
   * @returns Success
   *
   * @throws {@link ResourceTags.ListTagsForResourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: ResourceTags.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, ResourceTags.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/resource-tags/{ResourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceId", value: request.resourceId, schema: s.string() }],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: ResourceTags.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Creates a tag for an EFS resource. You can create tags for EFS file systems and access points
   * using this API operation. This operation requires permissions for the
   * elasticfilesystem:TagResource action.
   *
   * @returns Success
   *
   * @throws {@link ResourceTags.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: ResourceTags.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ResourceTags.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2015-02-01/resource-tags/{ResourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceId", value: request.resourceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourceTags201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ResourceTags.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from an EFS resource. You can remove tags from EFS file systems and access points
   * using this API operation. This operation requires permissions for the
   * elasticfilesystem:UntagResource action.
   *
   * @returns Success
   *
   * @throws {@link ResourceTags.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: ResourceTags.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ResourceTags.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2015-02-01/resource-tags/{ResourceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceId", value: request.resourceId, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ResourceTags.UntagResourceError,
      },
      options,
    );
  }
}

export namespace ResourceTags {
  export type ListTagsForResourceRequest = {
    /**
     * Specifies the EFS resource you want to retrieve tags for. You can retrieve tags for EFS file
     * systems and access points using this API endpoint.
     */
    resourceId: string;
    /**
     * (Optional) Specifies the maximum number of tag objects to return in the response. The default
     * value is 100.
     */
    maxResults?: number;
    /**
     * (Optional) You can use NextToken in a subsequent request to fetch the next page of access
     * point descriptions if the response payload was paginated.
     */
    nextToken?: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointNotFound", AccessPointNotFound>
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 404, kind: "accessPointNotFound", decode: { kind: "json", schema: accessPointNotFoundSchema } },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type TagResourceRequest = {
    /** The ID specifying the EFS resource that you want to create a tag for. */
    resourceId: string;
    body?: ResourceTags201521Request;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointNotFound", AccessPointNotFound>
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 404, kind: "accessPointNotFound", decode: { kind: "json", schema: accessPointNotFoundSchema } },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type UntagResourceRequest = {
    /** Specifies the EFS resource that you want to remove tags from. */
    resourceId: string;
    /**
     * The keys of the key-value tag pairs that you want to remove from the specified EFS resource.
     */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointNotFound", AccessPointNotFound>
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 404, kind: "accessPointNotFound", decode: { kind: "json", schema: accessPointNotFoundSchema } },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }
}
