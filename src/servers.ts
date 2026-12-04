import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{defaultHost}")),
    defaultHost: s.of(s.defaulted(s.string(), "www.example.com")),
  },
  defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.adanos.com")),
  },
  secondary: { baseUrl: s.of(s.defaulted(s.string(), "https://api.adanos.org")) },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: resolveBaseUrl(
      defaultAdanosMarketSentimentApiDocumentationHealthCheckApiServer(options),
    ),
    secondary: resolveBaseUrl(secondaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAdanosMarketSentimentApiDocumentationHealthCheckApi: (subPath) => ({
      baseUrl: base.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi,
      subPath,
    }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: {
      defaultHost: serverSchemas.default.defaultHost.decode(options.serverOptions?.default?.defaultHost),
    },
  };
}

function defaultAdanosMarketSentimentApiDocumentationHealthCheckApiServer(
  options: ClientOptions,
): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi.baseUrl.decode(
      options.serverOptions?.defaultAdanosMarketSentimentApiDocumentationHealthCheckApi?.baseUrl,
    ),
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl) };
}
