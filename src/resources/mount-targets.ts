import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { accessPointNotFoundSchema, type AccessPointNotFound } from "../models/access-point-not-found.js";
import {
  availabilityZonesMismatchSchema,
  type AvailabilityZonesMismatch,
} from "../models/availability-zones-mismatch.js";
import { badRequestSchema, type BadRequest } from "../models/bad-request.js";
import { dependencyTimeoutSchema, type DependencyTimeout } from "../models/dependency-timeout.js";
import {
  describeMountTargetsResponseSchema,
  type DescribeMountTargetsResponse,
} from "../models/describe-mount-targets-response.js";
import { fileSystemNotFoundSchema, type FileSystemNotFound } from "../models/file-system-not-found.js";
import {
  incorrectFileSystemLifeCycleStateSchema,
  type IncorrectFileSystemLifeCycleState,
} from "../models/incorrect-file-system-life-cycle-state.js";
import { internalServerErrorSchema, type InternalServerError } from "../models/internal-server-error.js";
import {
  mountTargetDescriptionSchema,
  type MountTargetDescription,
} from "../models/mount-target-description.js";
import { mountTargetNotFoundSchema, type MountTargetNotFound } from "../models/mount-target-not-found.js";
import {
  mountTargets201521RequestSchema,
  type MountTargets201521Request,
} from "../models/mount-targets201521-request.js";
import type { Servers } from "../servers.js";

export class MountTargets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Mount Target
   *
   * @remarks
   * Creates a mount target for a file system. You can then mount the file system on EC2 instances
   * by using the mount target. You can create one mount target in each Availability Zone in your
   * VPC. All EC2 instances in a VPC within a given Availability Zone share a single mount target
   * for a given file system. If you have multiple subnets in an Availability Zone, you create a
   * mount target in one of the subnets. EC2 instances do not need to be in the same subnet as the
   * mount target in order to access their file system. You can create only one mount target for a
   * One Zone file system. You must create that mount target in the same Availability Zone in which
   * the file system is located. Use the AvailabilityZoneName and AvailabiltyZoneId properties in
   * the DescribeFileSystems response object to get this information. Use the subnetId associated
   * with the file system's Availability Zone when creating the mount target. For more information,
   * see Amazon EFS: How it Works. To create a mount target for a file system, the file system's
   * lifecycle state must be available. For more information, see DescribeFileSystems. In the
   * request, provide the following: The file system ID for which you are creating the m
   *
   * @returns Success
   *
   * @throws {@link MountTargets.CreateMountTargetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMountTarget(
    request: MountTargets.CreateMountTargetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<MountTargetDescription, MountTargets.CreateMountTargetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2015-02-01/mount-targets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => mountTargets201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: mountTargetDescriptionSchema },
        errorFactory: MountTargets.CreateMountTargetError,
      },
      options,
    );
  }

  /**
   * Delete Mount Target
   *
   * @remarks
   * Deletes the specified mount target. This operation forcibly breaks any mounts of the file
   * system by using the mount target that is being deleted, which might disrupt instances or
   * applications using those mounts. To avoid applications getting cut off abruptly, you might
   * consider unmounting any mounts of the mount target, if feasible. The operation also deletes the
   * associated network interface. Uncommitted writes might be lost, but breaking a mount target
   * using this operation does not corrupt the file system itself. The file system you created
   * remains. You can mount an EC2 instance in your VPC by using another mount target. This
   * operation requires permissions for the following action on the file system:
   * elasticfilesystem:DeleteMountTarget The DeleteMountTarget call returns while the mount target
   * state is still deleting. You can check the mount target deletion by calling the
   * DescribeMountTargets operation, which returns a list of mount target descriptions for the given
   * file system. The operation also requires permissions for the following Amazon EC2 action on the
   * mount target's network interface: ec2:DeleteNetworkInterface
   *
   * @returns Success
   *
   * @throws {@link MountTargets.DeleteMountTargetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMountTarget(
    request: MountTargets.DeleteMountTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, MountTargets.DeleteMountTargetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2015-02-01/mount-targets/{MountTargetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MountTargetId", value: request.mountTargetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: MountTargets.DeleteMountTargetError,
      },
      options,
    );
  }

  /**
   * Describe Mount Targets
   *
   * @remarks
   * Returns the descriptions of all the current mount targets, or a specific mount target, for a
   * file system. When requesting all of the current mount targets, the order of mount targets
   * returned in the response is unspecified. This operation requires permissions for the
   * elasticfilesystem:DescribeMountTargets action, on either the file system ID that you specify in
   * FileSystemId, or on the file system of the mount target that you specify in MountTargetId.
   *
   * @returns Success
   *
   * @throws {@link MountTargets.DescribeMountTargetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMountTargets(
    request: MountTargets.DescribeMountTargetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeMountTargetsResponse, MountTargets.DescribeMountTargetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/mount-targets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxItems", value: request.maxItems, schema: s.optional(s.int()) },
          { name: "Marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "FileSystemId", value: request.fileSystemId, schema: s.optional(s.string()) },
          { name: "MountTargetId", value: request.mountTargetId, schema: s.optional(s.string()) },
          { name: "AccessPointId", value: request.accessPointId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeMountTargetsResponseSchema },
        errorFactory: MountTargets.DescribeMountTargetsError,
      },
      options,
    );
  }
}

export namespace MountTargets {
  export type CreateMountTargetRequest = {
    body?: MountTargets201521Request;
  };

  export class CreateMountTargetError extends ApiError {
    declare readonly payload:
      | Declared<"availabilityZonesMismatch", AvailabilityZonesMismatch>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMountTargetError> = [
      {
        on: 400,
        kind: "availabilityZonesMismatch",
        decode: { kind: "json", schema: availabilityZonesMismatchSchema },
      },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 409,
        kind: "incorrectFileSystemLifeCycleState",
        decode: { kind: "json", schema: incorrectFileSystemLifeCycleStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DeleteMountTargetRequest = {
    /** The ID of the mount target to delete (String). */
    mountTargetId: string;
  };

  export class DeleteMountTargetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"dependencyTimeout", DependencyTimeout>
      | Declared<"internalServerError", InternalServerError>
      | Declared<"mountTargetNotFound", MountTargetNotFound>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMountTargetError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 504, kind: "dependencyTimeout", decode: { kind: "json", schema: dependencyTimeoutSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
      { on: 404, kind: "mountTargetNotFound", decode: { kind: "json", schema: mountTargetNotFoundSchema } },
    ];
  }

  export type DescribeMountTargetsRequest = {
    /**
     * (Optional) Maximum number of mount targets to return in the response. Currently, this number
     * is automatically set to 10, and other values are ignored. The response is paginated at 100
     * per page if you have more than 100 mount targets.
     */
    maxItems?: number;
    /**
     * (Optional) Opaque pagination token returned from a previous DescribeMountTargets operation
     * (String). If present, it specifies to continue the list from where the previous returning
     * call left off.
     */
    marker?: string;
    /**
     * (Optional) ID of the file system whose mount targets you want to list (String). It must be
     * included in your request if an AccessPointId or MountTargetId is not included. Accepts either
     * a file system ID or ARN as input.
     */
    fileSystemId?: string;
    /**
     * (Optional) ID of the mount target that you want to have described (String). It must be
     * included in your request if FileSystemId is not included. Accepts either a mount target ID or
     * ARN as input.
     */
    mountTargetId?: string;
    /**
     * (Optional) The ID of the access point whose mount targets that you want to list. It must be
     * included in your request if a FileSystemId or MountTargetId is not included in your request.
     * Accepts either an access point ID or ARN as input.
     */
    accessPointId?: string;
  };

  export class DescribeMountTargetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointNotFound", AccessPointNotFound>
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMountTargetsError> = [
      { on: 404, kind: "accessPointNotFound", decode: { kind: "json", schema: accessPointNotFoundSchema } },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }
}
