import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessPoints } from "./resources/access-points.js";
import { Filesystems } from "./resources/filesystems.js";
import { MountTargets } from "./resources/mount-targets.js";
import { Operations } from "./resources/operations.js";
import { Policy } from "./resources/policy.js";
import { ResourceTags } from "./resources/resource-tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Elastic File System. 3 operation(s).
 */
export class AmazonEfsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessPoints?: AccessPoints;
  #filesystems?: Filesystems;
  #mountTargets?: MountTargets;
  #operations?: Operations;
  #policy?: Policy;
  #resourceTags?: ResourceTags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_EFS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEfsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessPoints(): AccessPoints {
    return (this.#accessPoints ??= new AccessPoints(this.#rawClient, this.#servers, this.#auth));
  }

  get filesystems(): Filesystems {
    return (this.#filesystems ??= new Filesystems(this.#rawClient, this.#servers, this.#auth));
  }

  get mountTargets(): MountTargets {
    return (this.#mountTargets ??= new MountTargets(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policy(): Policy {
    return (this.#policy ??= new Policy(this.#rawClient, this.#servers, this.#auth));
  }

  get resourceTags(): ResourceTags {
    return (this.#resourceTags ??= new ResourceTags(this.#rawClient, this.#servers, this.#auth));
  }
}
