<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolymarketStocks — operations

Accessor: `client.polymarketStocks` · Source: `src/resources/polymarket-stocks.ts` · 9 operations · Request and error types: namespace `PolymarketStocks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### comparePolymarketStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `comparePolymarketStocks(request: PolymarketStocks.ComparePolymarketStocksRequest, options?: RequestOptions): ApiPromise<PolymarketCompareResponse, PolymarketStocks.ComparePolymarketStocksError>`
- **Wire**: `GET /polymarket/stocks/v1/compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.ComparePolymarketStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422ComparepolymarketstocksComparePolymarketStocks"` [422] `Response422ComparepolymarketstocksComparePolymarketStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.ComparePolymarketStocksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tickers` | `query` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `PolymarketCompareResponse` | `polymarketCompareResponseSchema` | `src/models/polymarket-compare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422ComparepolymarketstocksComparePolymarketStocks` | `response422ComparepolymarketstocksComparePolymarketStocksSchema` | `src/models/unions/response422-comparepolymarketstocks-compare-polymarket-stocks.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getPolymarketMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketMarketSentiment(request?: PolymarketStocks.GetPolymarketMarketSentimentRequest, options?: RequestOptions): ApiPromise<PolymarketMarketSentimentResponse, PolymarketStocks.GetPolymarketMarketSentimentError>`
- **Wire**: `GET /polymarket/stocks/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment"` [422] `Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.GetPolymarketMarketSentimentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `PolymarketMarketSentimentResponse` | `polymarketMarketSentimentResponseSchema` | `src/models/polymarket-market-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetpolymarketmarketsentimentGetPolymarketMarketSentiment` | `response422GetpolymarketmarketsentimentGetPolymarketMarketSentimentSchema` | `src/models/unions/response422-getpolymarketmarketsentiment-get-polymarket-market-sentiment.ts` |

### getPolymarketStats

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketStats(options?: RequestOptions): ApiPromise<PolymarketStatsResponse, PolymarketStocks.GetPolymarketStatsError>`
- **Wire**: `GET /polymarket/stocks/v1/stats`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketStatsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `PolymarketStatsResponse` | `polymarketStatsResponseSchema` | `src/models/polymarket-stats-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |

### getPolymarketStock

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketStock(request: PolymarketStocks.GetPolymarketStockRequest, options?: RequestOptions): ApiPromise<PolymarketStockDetailResponse, PolymarketStocks.GetPolymarketStockError>`
- **Wire**: `GET /polymarket/stocks/v1/stock/{ticker}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketStockDetailResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketStockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetpolymarketstockGetPolymarketStock"` [422] `Response422GetpolymarketstockGetPolymarketStock` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.GetPolymarketStockRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `PolymarketStockDetailResponse` | `polymarketStockDetailResponseSchema` | `src/models/polymarket-stock-detail-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetpolymarketstockGetPolymarketStock` | `response422GetpolymarketstockGetPolymarketStockSchema` | `src/models/unions/response422-getpolymarketstock-get-polymarket-stock.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getPolymarketStockRawMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketStockRawMentions(request: PolymarketStocks.GetPolymarketStockRawMentionsRequest, options?: RequestOptions): ApiPromise<PolymarketRawMentionsResponse, PolymarketStocks.GetPolymarketStockRawMentionsError>`
- **Wire**: `GET /polymarket/stocks/v1/stock/{ticker}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketStockRawMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions"` [422] `Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.GetPolymarketStockRawMentionsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes | — |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `50` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `PolymarketRawMentionsResponse` | `polymarketRawMentionsResponseSchema` | `src/models/polymarket-raw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentions` | `response422GetpolymarketstockrawmentionsGetPolymarketStockRawMentionsSchema` | `src/models/unions/response422-getpolymarketstockrawmentions-get-polymarket-stock-raw-mentions.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getPolymarketTrendingCountries

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketTrendingCountries(request?: PolymarketStocks.GetPolymarketTrendingCountriesRequest, options?: RequestOptions): ApiPromise<PolymarketTrendingCountry[], PolymarketStocks.GetPolymarketTrendingCountriesError>`
- **Wire**: `GET /polymarket/stocks/v1/trending/countries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketTrendingCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketTrendingCountriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries"` [422] `Response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.GetPolymarketTrendingCountriesRequest` (4):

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
| `PolymarketTrendingCountry` | `polymarketTrendingCountrySchema` | `src/models/polymarket-trending-country.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountries` | `response422GetpolymarkettrendingcountriesGetPolymarketTrendingCountriesSchema` | `src/models/unions/response422-getpolymarkettrendingcountries-get-polymarket-trending-countries.ts` |

### getPolymarketTrendingSectors

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketTrendingSectors(request?: PolymarketStocks.GetPolymarketTrendingSectorsRequest, options?: RequestOptions): ApiPromise<PolymarketTrendingSector[], PolymarketStocks.GetPolymarketTrendingSectorsError>`
- **Wire**: `GET /polymarket/stocks/v1/trending/sectors`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketTrendingSector[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketTrendingSectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors"` [422] `Response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.GetPolymarketTrendingSectorsRequest` (4):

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
| `PolymarketTrendingSector` | `polymarketTrendingSectorSchema` | `src/models/polymarket-trending-sector.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectors` | `response422GetpolymarkettrendingsectorsGetPolymarketTrendingSectorsSchema` | `src/models/unions/response422-getpolymarkettrendingsectors-get-polymarket-trending-sectors.ts` |

### getPolymarketTrendingStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPolymarketTrendingStocks(request?: PolymarketStocks.GetPolymarketTrendingStocksRequest, options?: RequestOptions): ApiPromise<PolymarketTrendingStock[], PolymarketStocks.GetPolymarketTrendingStocksError>`
- **Wire**: `GET /polymarket/stocks/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketTrendingStock[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.GetPolymarketTrendingStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks"` [422] `Response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.GetPolymarketTrendingStocksRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `type` | `query` | `TypeGetPolymarketTrendingStocks` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `TypeGetPolymarketTrendingStocks` | `typeGetPolymarketTrendingStocksSchema` | `src/models/unions/type-get-polymarket-trending-stocks.ts` |
| `PolymarketTrendingStock` | `polymarketTrendingStockSchema` | `src/models/polymarket-trending-stock.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetpolymarkettrendingstocksGetPolymarketTrendingStocks` | `response422GetpolymarkettrendingstocksGetPolymarketTrendingStocksSchema` | `src/models/unions/response422-getpolymarkettrendingstocks-get-polymarket-trending-stocks.ts` |

### searchPolymarketStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchPolymarketStocks(request: PolymarketStocks.SearchPolymarketStocksRequest, options?: RequestOptions): ApiPromise<PolymarketSearchResponse, PolymarketStocks.SearchPolymarketStocksError>`
- **Wire**: `GET /polymarket/stocks/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PolymarketSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `PolymarketStocks.SearchPolymarketStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchpolymarketstocksSearchPolymarketStocks"` [422] `Response422SearchpolymarketstocksSearchPolymarketStocks` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolymarketStocks.SearchPolymarketStocksRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `PolymarketSearchResponse` | `polymarketSearchResponseSchema` | `src/models/polymarket-search-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422SearchpolymarketstocksSearchPolymarketStocks` | `response422SearchpolymarketstocksSearchPolymarketStocksSchema` | `src/models/unions/response422-searchpolymarketstocks-search-polymarket-stocks.ts` |

