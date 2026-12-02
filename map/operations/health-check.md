<!-- Generated file — do not edit; regenerated with the SDK. -->

# HealthCheck — operations

Accessor: `client.healthCheck` · Source: `src/resources/health-check.ts` · 6 operations · Request and error types: namespace `HealthCheck`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHealth

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getHealth(options?: RequestOptions): ApiPromise<HealthResponse, ApiError>`
- **Wire**: `GET /reddit/stocks/v1/health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `HealthResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `HealthResponse` | `healthResponseSchema` | `src/models/health-response.ts` |

### getNewsHealth

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsHealth(options?: RequestOptions): ApiPromise<HealthResponse, ApiError>`
- **Wire**: `GET /news/stocks/v1/health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `HealthResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `HealthResponse` | `healthResponseSchema` | `src/models/health-response.ts` |

### getPolymarketHealth

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketHealth(options?: RequestOptions): ApiPromise<PolymarketHealthResponse, ApiError>`
- **Wire**: `GET /polymarket/stocks/v1/health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketHealthResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `PolymarketHealthResponse` | `polymarketHealthResponseSchema` | `src/models/polymarket-health-response.ts` |

### getRedditCryptoHealth

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoHealth(options?: RequestOptions): ApiPromise<CryptoHealthResponse, ApiError>`
- **Wire**: `GET /reddit/crypto/v1/health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoHealthResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoHealthResponse` | `cryptoHealthResponseSchema` | `src/models/crypto-health-response.ts` |

### getRootHealth

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRootHealth(options?: RequestOptions): ApiPromise<RootHealthResponse, HealthCheck.GetRootHealthError>`
- **Wire**: `GET /health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RootHealthResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `HealthCheck.GetRootHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rootHealthResponse"` [503] `RootHealthResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `RootHealthResponse` | `rootHealthResponseSchema` | `src/models/root-health-response.ts` |

### getXHealth

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXHealth(options?: RequestOptions): ApiPromise<XHealthResponse, ApiError>`
- **Wire**: `GET /x/stocks/v1/health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XHealthResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `XHealthResponse` | `xHealthResponseSchema` | `src/models/xhealth-response.ts` |

