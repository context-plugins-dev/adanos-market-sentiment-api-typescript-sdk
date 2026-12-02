import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";
import { ServerEnvironment } from "./servers.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * API key for authentication.
   *
   * Get your API key at https://adanos.org/register.
   *
   * Format: `sk_live_` followed by 32 hexadecimal characters. Example: `REDACTED_STRIPE_KEY`.
   *
   * @remarks
   * Unset, it is read from `ADANOS_MARKET_SENTIMENT_API_API_KEY_AUTH`.
   */
  readonly apiKeyAuth?: SecretProvider | undefined;
};

type ServerOptions =
  | {
      readonly serverEnvironment?: typeof ServerEnvironment.Production;
      readonly serverOptions?: {
        /** Production */
        default?: {
          baseUrl?: string;
          /** @default "www.example.com" */
          defaultHost?: string;
        };
        /** Production */
        defaultAdanosMarketSentimentApiDocumentationHealthCheckApi?: {
          baseUrl?: string;
        };
      };
    }
  | {
      readonly serverEnvironment: typeof ServerEnvironment.Environment2;
      readonly serverOptions?: {
        /** Production */
        default?: {
          baseUrl?: string;
          /** @default "www.example.com" */
          defaultHost?: string;
        };
        /** Production */
        defaultAdanosMarketSentimentApiDocumentationHealthCheckApi?: {
          baseUrl?: string;
        };
      };
    };
