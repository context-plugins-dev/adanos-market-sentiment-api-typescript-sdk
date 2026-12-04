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
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422CompareredditcryptotokensCompareRedditCryptoTokens"` [422] `Response422CompareredditcryptotokensCompareRedditCryptoTokens` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422CompareredditcryptotokensCompareRedditCryptoTokens` | `response422CompareredditcryptotokensCompareRedditCryptoTokensSchema` | `src/models/unions/response422-compareredditcryptotokens-compare-reddit-crypto-tokens.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422CompareredditcryptotokensCompareRedditCryptoTokens"` [422] `Response422CompareredditcryptotokensCompareRedditCryptoTokens` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422CompareredditcryptotokensCompareRedditCryptoTokens` | `response422CompareredditcryptotokensCompareRedditCryptoTokensSchema` | `src/models/unions/response422-compareredditcryptotokens-compare-reddit-crypto-tokens.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getRedditCryptoMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoMarketSentiment(request?: RedditCrypto.GetRedditCryptoMarketSentimentRequest, options?: RequestOptions): ApiPromise<CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentError>`
- **Wire**: `GET /reddit/crypto/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment"` [422] `Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment` | `response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentimentSchema` | `src/models/unions/response422-getredditcryptomarketsentiment-get-reddit-crypto-market-sentiment.ts` |

### getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi(request?: RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment"` [422] `Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentiment` | `response422GetredditcryptomarketsentimentGetRedditCryptoMarketSentimentSchema` | `src/models/unions/response422-getredditcryptomarketsentiment-get-reddit-crypto-market-sentiment.ts` |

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
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptotokenGetRedditCryptoToken"` [422] `Response422GetredditcryptotokenGetRedditCryptoToken` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptotokenGetRedditCryptoToken` | `response422GetredditcryptotokenGetRedditCryptoTokenSchema` | `src/models/unions/response422-getredditcryptotoken-get-reddit-crypto-token.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getRedditCryptoTokenMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTokenMentions(request: RedditCrypto.GetRedditCryptoTokenMentionsRequest, options?: RequestOptions): ApiPromise<CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsError>`
- **Wire**: `GET /reddit/crypto/v1/token/{symbol}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions"` [422] `Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions` | `response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentionsSchema` | `src/models/unions/response422-getredditcryptotokenmentions-get-reddit-crypto-token-mentions.ts` |

### getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /token/{symbol}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions"` [422] `Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentions` | `response422GetredditcryptotokenmentionsGetRedditCryptoTokenMentionsSchema` | `src/models/unions/response422-getredditcryptotokenmentions-get-reddit-crypto-token-mentions.ts` |

### getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /token/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTokenSentiment`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptotokenGetRedditCryptoToken"` [422] `Response422GetredditcryptotokenGetRedditCryptoToken` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptotokenGetRedditCryptoToken` | `response422GetredditcryptotokenGetRedditCryptoTokenSchema` | `src/models/unions/response422-getredditcryptotoken-get-reddit-crypto-token.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getRedditCryptoTrending

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTrending(request?: RedditCrypto.GetRedditCryptoTrendingRequest, options?: RequestOptions): ApiPromise<CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingError>`
- **Wire**: `GET /reddit/crypto/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTrendingToken[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTrendingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptotrendingGetRedditCryptoTrending"` [422] `Response422GetredditcryptotrendingGetRedditCryptoTrending` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptotrendingGetRedditCryptoTrending` | `response422GetredditcryptotrendingGetRedditCryptoTrendingSchema` | `src/models/unions/response422-getredditcryptotrending-get-reddit-crypto-trending.ts` |

### getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi(request?: RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise<CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError>`
- **Wire**: `GET /trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoTrendingToken[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditcryptotrendingGetRedditCryptoTrending"` [422] `Response422GetredditcryptotrendingGetRedditCryptoTrending` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422GetredditcryptotrendingGetRedditCryptoTrending` | `response422GetredditcryptotrendingGetRedditCryptoTrendingSchema` | `src/models/unions/response422-getredditcryptotrending-get-reddit-crypto-trending.ts` |

### searchRedditCrypto

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchRedditCrypto(request: RedditCrypto.SearchRedditCryptoRequest, options?: RequestOptions): ApiPromise<CryptoSearchResponse, RedditCrypto.SearchRedditCryptoError>`
- **Wire**: `GET /reddit/crypto/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.SearchRedditCryptoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchredditcryptoSearchRedditCrypto"` [422] `Response422SearchredditcryptoSearchRedditCrypto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422SearchredditcryptoSearchRedditCrypto` | `response422SearchredditcryptoSearchRedditCryptoSchema` | `src/models/unions/response422-searchredditcrypto-search-reddit-crypto.ts` |

### searchRedditCrypto1

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchRedditCrypto1(request: RedditCrypto.SearchRedditCrypto1Request, options?: RequestOptions): ApiPromise<CryptoSearchResponse, RedditCrypto.SearchRedditCrypto1Error>`
- **Wire**: `GET /search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CryptoSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditCrypto.SearchRedditCrypto1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchredditcryptoSearchRedditCrypto"` [422] `Response422SearchredditcryptoSearchRedditCrypto` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422SearchredditcryptoSearchRedditCrypto` | `response422SearchredditcryptoSearchRedditCryptoSchema` | `src/models/unions/response422-searchredditcrypto-search-reddit-crypto.ts` |

