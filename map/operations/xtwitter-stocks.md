<!-- Generated file — do not edit; regenerated with the SDK. -->

# XTwitterStocks — operations

Accessor: `client.xTwitterStocks` · Source: `src/resources/xtwitter-stocks.ts` · 10 operations · Request and error types: namespace `XTwitterStocks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### compareXStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareXStocks(request: XTwitterStocks.CompareXStocksRequest, options?: RequestOptions): ApiPromise<XCompareResponse, XTwitterStocks.CompareXStocksError>`
- **Wire**: `GET /x/stocks/v1/compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.CompareXStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422ComparexstocksCompareXStocks"` [422] `Response422ComparexstocksCompareXStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.CompareXStocksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tickers` | `query` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `XCompareResponse` | `xCompareResponseSchema` | `src/models/xcompare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422ComparexstocksCompareXStocks` | `response422ComparexstocksCompareXStocksSchema` | `src/models/unions/response422-comparexstocks-compare-xstocks.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getXMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXMarketSentiment(request?: XTwitterStocks.GetXMarketSentimentRequest, options?: RequestOptions): ApiPromise<XMarketSentimentResponse, XTwitterStocks.GetXMarketSentimentError>`
- **Wire**: `GET /x/stocks/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxmarketsentimentGetXMarketSentiment"` [422] `Response422GetxmarketsentimentGetXMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXMarketSentimentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `XMarketSentimentResponse` | `xMarketSentimentResponseSchema` | `src/models/xmarket-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxmarketsentimentGetXMarketSentiment` | `response422GetxmarketsentimentGetXMarketSentimentSchema` | `src/models/unions/response422-getxmarketsentiment-get-xmarket-sentiment.ts` |

### getXStats

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXStats(options?: RequestOptions): ApiPromise<XStatsResponse, XTwitterStocks.GetXStatsError>`
- **Wire**: `GET /x/stocks/v1/stats`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XStatsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `XStatsResponse` | `xStatsResponseSchema` | `src/models/xstats-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |

### getXStockExplanation

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXStockExplanation(request: XTwitterStocks.GetXStockExplanationRequest, options?: RequestOptions): ApiPromise<StockExplanationResponse, XTwitterStocks.GetXStockExplanationError>`
- **Wire**: `GET /x/stocks/v1/stock/{ticker}/explain`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StockExplanationResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXStockExplanationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxstockexplanationGetXStockExplanation"` [422] `Response422GetxstockexplanationGetXStockExplanation` · `"error503"` [503] `unknown` · `"errorResponse2"` [504] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXStockExplanationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StockExplanationResponse` | `stockExplanationResponseSchema` | `src/models/stock-explanation-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxstockexplanationGetXStockExplanation` | `response422GetxstockexplanationGetXStockExplanationSchema` | `src/models/unions/response422-getxstockexplanation-get-xstock-explanation.ts` |

### getXStockRawMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXStockRawMentions(request: XTwitterStocks.GetXStockRawMentionsRequest, options?: RequestOptions): ApiPromise<XRawMentionsResponse, XTwitterStocks.GetXStockRawMentionsError>`
- **Wire**: `GET /x/stocks/v1/stock/{ticker}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXStockRawMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxstockrawmentionsGetXStockRawMentions"` [422] `Response422GetxstockrawmentionsGetXStockRawMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXStockRawMentionsRequest` (5):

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
| `XRawMentionsResponse` | `xRawMentionsResponseSchema` | `src/models/xraw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxstockrawmentionsGetXStockRawMentions` | `response422GetxstockrawmentionsGetXStockRawMentionsSchema` | `src/models/unions/response422-getxstockrawmentions-get-xstock-raw-mentions.ts` |

### getXStockSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXStockSentiment(request: XTwitterStocks.GetXStockSentimentRequest, options?: RequestOptions): ApiPromise<XStockDetailResponse, XTwitterStocks.GetXStockSentimentError>`
- **Wire**: `GET /x/stocks/v1/stock/{ticker}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XStockDetailResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXStockSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxstocksentimentGetXStockSentiment"` [422] `Response422GetxstocksentimentGetXStockSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXStockSentimentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `XStockDetailResponse` | `xStockDetailResponseSchema` | `src/models/xstock-detail-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxstocksentimentGetXStockSentiment` | `response422GetxstocksentimentGetXStockSentimentSchema` | `src/models/unions/response422-getxstocksentiment-get-xstock-sentiment.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getXTrendingCountries

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXTrendingCountries(request?: XTwitterStocks.GetXTrendingCountriesRequest, options?: RequestOptions): ApiPromise<XTrendingCountry[], XTwitterStocks.GetXTrendingCountriesError>`
- **Wire**: `GET /x/stocks/v1/trending/countries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XTrendingCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXTrendingCountriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxtrendingcountriesGetXTrendingCountries"` [422] `Response422GetxtrendingcountriesGetXTrendingCountries` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXTrendingCountriesRequest` (4):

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
| `XTrendingCountry` | `xTrendingCountrySchema` | `src/models/xtrending-country.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxtrendingcountriesGetXTrendingCountries` | `response422GetxtrendingcountriesGetXTrendingCountriesSchema` | `src/models/unions/response422-getxtrendingcountries-get-xtrending-countries.ts` |

### getXTrendingSectors

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXTrendingSectors(request?: XTwitterStocks.GetXTrendingSectorsRequest, options?: RequestOptions): ApiPromise<XTrendingSector[], XTwitterStocks.GetXTrendingSectorsError>`
- **Wire**: `GET /x/stocks/v1/trending/sectors`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XTrendingSector[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXTrendingSectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxtrendingsectorsGetXTrendingSectors"` [422] `Response422GetxtrendingsectorsGetXTrendingSectors` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXTrendingSectorsRequest` (4):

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
| `XTrendingSector` | `xTrendingSectorSchema` | `src/models/xtrending-sector.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxtrendingsectorsGetXTrendingSectors` | `response422GetxtrendingsectorsGetXTrendingSectorsSchema` | `src/models/unions/response422-getxtrendingsectors-get-xtrending-sectors.ts` |

### getXTrendingStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXTrendingStocks(request?: XTwitterStocks.GetXTrendingStocksRequest, options?: RequestOptions): ApiPromise<XTrendingStock[], XTwitterStocks.GetXTrendingStocksError>`
- **Wire**: `GET /x/stocks/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XTrendingStock[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXTrendingStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetxtrendingstocksGetXTrendingStocks"` [422] `Response422GetxtrendingstocksGetXTrendingStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXTrendingStocksRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `type` | `query` | `TypeGetXTrendingStocks` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `TypeGetXTrendingStocks` | `typeGetXTrendingStocksSchema` | `src/models/unions/type-get-xtrending-stocks.ts` |
| `XTrendingStock` | `xTrendingStockSchema` | `src/models/xtrending-stock.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetxtrendingstocksGetXTrendingStocks` | `response422GetxtrendingstocksGetXTrendingStocksSchema` | `src/models/unions/response422-getxtrendingstocks-get-xtrending-stocks.ts` |

### searchXStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchXStocks(request: XTwitterStocks.SearchXStocksRequest, options?: RequestOptions): ApiPromise<XSearchResponse, XTwitterStocks.SearchXStocksError>`
- **Wire**: `GET /x/stocks/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.SearchXStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchxstocksSearchXStocks"` [422] `Response422SearchxstocksSearchXStocks` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.SearchXStocksRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `XSearchResponse` | `xSearchResponseSchema` | `src/models/xsearch-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422SearchxstocksSearchXStocks` | `response422SearchxstocksSearchXStocksSchema` | `src/models/unions/response422-searchxstocks-search-xstocks.ts` |

