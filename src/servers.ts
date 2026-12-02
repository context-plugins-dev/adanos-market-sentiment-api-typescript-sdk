import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { ConfigurationError } from "./core/errors.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export const ServerEnvironment = {
  Production: "production",
  Environment2: "environment2",
} as const;
export type ServerEnvironment = (typeof ServerEnvironment)[keyof typeof ServerEnvironment];

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: (subPath: string) => UrlTemplate;
};

const productionSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{defaultHost}")),
    defaultHost: s.of(s.defaulted(s.string(), "www.example.com")),
  },
  defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.adanos.com")),
  },
};

const environment2Schemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{defaultHost}")),
    defaultHost: s.of(s.defaulted(s.string(), "www.example.com")),
  },
  defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.adanos.org")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: resolveBaseUrl(
      defaultAdanosMarketSentimentApiDocumentationHealthCheckApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: (subPath) => ({
      baseUrl: base.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  const environment = options.serverEnvironment;
  switch (environment) {
    case ServerEnvironment.Production:
    case undefined:
      return {
        baseUrl: productionSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
        variables: {
          defaultHost: productionSchemas.default.defaultHost.decode(
            options.serverOptions?.default?.defaultHost,
          ),
        },
      };
    case ServerEnvironment.Environment2:
      return {
        baseUrl: environment2Schemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
        variables: {
          defaultHost: environment2Schemas.default.defaultHost.decode(
            options.serverOptions?.default?.defaultHost,
          ),
        },
      };
    default:
      unknownEnvironment(environment);
  }
}

function defaultAdanosMarketSentimentApiDocumentationHealthCheckApiServer(
  options: ClientOptions,
): ServerBase {
  const environment = options.serverEnvironment;
  switch (environment) {
    case ServerEnvironment.Production:
    case undefined:
      return {
        baseUrl: productionSchemas.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi.baseUrl.decode(
          options.serverOptions?.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi?.baseUrl,
        ),
      };
    case ServerEnvironment.Environment2:
      return {
        baseUrl:
          environment2Schemas.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi.baseUrl.decode(
            options.serverOptions?.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi?.baseUrl,
          ),
      };
    default:
      unknownEnvironment(environment);
  }
}

function unknownEnvironment(environment: never): never {
  throw new ConfigurationError(`Unknown server environment: ${String(environment)}`);
}
