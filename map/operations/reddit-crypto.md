<!-- Generated file — do not edit; regenerated with the SDK. -->

# RedditCrypto — operations

Accessor: `client.redditCrypto` · Source: `src/resources/reddit-crypto.ts` · 13 operations · Request and error types: namespace `RedditCrypto`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### compareRedditCryptoTokens

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareRedditCryptoTokens(request: RedditCrypto.CompareRedditCryptoTokensRequest, options?: RequestOptions): ApiPromise<CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensError>`
- **Wire**: `GET /reddit/crypto/v1/compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.CompareRedditCryptoTokensError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Compareredditcryptotokens1"` [422] `Response422Compareredditcryptotokens1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.CompareRedditCryptoTokensRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbols` | `query` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `CryptoCompareResponse` | `cryptoCompareResponseSchema` | `src/models/crypto-compare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Compareredditcryptotokens1` | `response422Compareredditcryptotokens1Schema` | `src/models/unions/response422-compareredditcryptotokens1.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Compareredditcryptotokens1"` [422] `Response422Compareredditcryptotokens1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbols` | `query` | `string` | yes |
| `from` | `query` | `string` (date) | no |
| `to` | `query` | `string` (date) | no |
| `days` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoCompareResponse` | `cryptoCompareResponseSchema` | `src/models/crypto-compare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Compareredditcryptotokens1` | `response422Compareredditcryptotokens1Schema` | `src/models/unions/response422-compareredditcryptotokens1.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getRedditCryptoMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoMarketSentiment(request?: RedditCrypto.GetRedditCryptoMarketSentimentRequest, options?: RequestOptions): ApiPromise<CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentError>`
- **Wire**: `GET /reddit/crypto/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptomarketsentiment1"` [422] `Response422Getredditcryptomarketsentiment1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoMarketSentimentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `CryptoMarketSentimentResponse` | `cryptoMarketSentimentResponseSchema` | `src/models/crypto-market-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptomarketsentiment1` | `response422Getredditcryptomarketsentiment1Schema` | `src/models/unions/response422-getredditcryptomarketsentiment1.ts` |

### getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi(request?: RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptomarketsentiment1"` [422] `Response422Getredditcryptomarketsentiment1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `string` (date) | no |
| `to` | `query` | `string` (date) | no |
| `days` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoMarketSentimentResponse` | `cryptoMarketSentimentResponseSchema` | `src/models/crypto-market-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptomarketsentiment1` | `response422Getredditcryptomarketsentiment1Schema` | `src/models/unions/response422-getredditcryptomarketsentiment1.ts` |

### getRedditCryptoStats

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoStats(options?: RequestOptions): ApiPromise<CryptoStatsResponse, RedditCrypto.GetRedditCryptoStatsError>`
- **Wire**: `GET /reddit/crypto/v1/stats`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoStatsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoStatsResponse` | `cryptoStatsResponseSchema` | `src/models/crypto-stats-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |

### getRedditCryptoToken

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoToken(request: RedditCrypto.GetRedditCryptoTokenRequest, options?: RequestOptions): ApiPromise<CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenError>`
- **Wire**: `GET /reddit/crypto/v1/token/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTokenSentiment`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptotoken1"` [422] `Response422Getredditcryptotoken1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoTokenRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `CryptoTokenSentiment` | `cryptoTokenSentimentSchema` | `src/models/crypto-token-sentiment.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptotoken1` | `response422Getredditcryptotoken1Schema` | `src/models/unions/response422-getredditcryptotoken1.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getRedditCryptoTokenMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTokenMentions(request: RedditCrypto.GetRedditCryptoTokenMentionsRequest, options?: RequestOptions): ApiPromise<CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsError>`
- **Wire**: `GET /reddit/crypto/v1/token/{symbol}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptotokenmentions1"` [422] `Response422Getredditcryptotokenmentions1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoTokenMentionsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `from` | `query` | — | `From` | no | — |
| `to` | `query` | — | `To` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `includeInherited` | `query` | `include_inherited` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `CryptoRawMentionsResponse` | `cryptoRawMentionsResponseSchema` | `src/models/crypto-raw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptotokenmentions1` | `response422Getredditcryptotokenmentions1Schema` | `src/models/unions/response422-getredditcryptotokenmentions1.ts` |

### getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /token/{symbol}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptotokenmentions1"` [422] `Response422Getredditcryptotokenmentions1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `from` | `query` | — | `string` (date) | no | — |
| `to` | `query` | — | `string` (date) | no | — |
| `days` | `query` | — | `number` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `includeInherited` | `query` | `include_inherited` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoRawMentionsResponse` | `cryptoRawMentionsResponseSchema` | `src/models/crypto-raw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptotokenmentions1` | `response422Getredditcryptotokenmentions1Schema` | `src/models/unions/response422-getredditcryptotokenmentions1.ts` |

### getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /token/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTokenSentiment`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptotoken1"` [422] `Response422Getredditcryptotoken1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `from` | `query` | `string` (date) | no |
| `to` | `query` | `string` (date) | no |
| `days` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoTokenSentiment` | `cryptoTokenSentimentSchema` | `src/models/crypto-token-sentiment.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptotoken1` | `response422Getredditcryptotoken1Schema` | `src/models/unions/response422-getredditcryptotoken1.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getRedditCryptoTrending

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTrending(request?: RedditCrypto.GetRedditCryptoTrendingRequest, options?: RequestOptions): ApiPromise<CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingError>`
- **Wire**: `GET /reddit/crypto/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTrendingToken[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTrendingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptotrending1"` [422] `Response422Getredditcryptotrending1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoTrendingRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `CryptoTrendingToken` | `cryptoTrendingTokenSchema` | `src/models/crypto-trending-token.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptotrending1` | `response422Getredditcryptotrending1Schema` | `src/models/unions/response422-getredditcryptotrending1.ts` |

### getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi(request?: RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTrendingToken[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getredditcryptotrending1"` [422] `Response422Getredditcryptotrending1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `string` (date) | no | — |
| `to` | `query` | `string` (date) | no | — |
| `days` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoTrendingToken` | `cryptoTrendingTokenSchema` | `src/models/crypto-trending-token.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getredditcryptotrending1` | `response422Getredditcryptotrending1Schema` | `src/models/unions/response422-getredditcryptotrending1.ts` |

### searchRedditCrypto

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchRedditCrypto(request: RedditCrypto.SearchRedditCryptoRequest, options?: RequestOptions): ApiPromise<CryptoSearchResponse, RedditCrypto.SearchRedditCryptoError>`
- **Wire**: `GET /reddit/crypto/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.SearchRedditCryptoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422Searchredditcrypto1"` [422] `Response422Searchredditcrypto1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.SearchRedditCryptoRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoSearchResponse` | `cryptoSearchResponseSchema` | `src/models/crypto-search-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Searchredditcrypto1` | `response422Searchredditcrypto1Schema` | `src/models/unions/response422-searchredditcrypto1.ts` |

### searchRedditCrypto1

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchRedditCrypto1(request: RedditCrypto.SearchRedditCrypto1Request, options?: RequestOptions): ApiPromise<CryptoSearchResponse, RedditCrypto.SearchRedditCrypto1Error>`
- **Wire**: `GET /search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.SearchRedditCrypto1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422Searchredditcrypto1"` [422] `Response422Searchredditcrypto1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditCrypto.SearchRedditCrypto1Request` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CryptoSearchResponse` | `cryptoSearchResponseSchema` | `src/models/crypto-search-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Searchredditcrypto1` | `response422Searchredditcrypto1Schema` | `src/models/unions/response422-searchredditcrypto1.ts` |

