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
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Comparexstocks1"` [422] `Response422Comparexstocks1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Comparexstocks1` | `response422Comparexstocks1Schema` | `src/models/unions/response422-comparexstocks1.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getXMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXMarketSentiment(request?: XTwitterStocks.GetXMarketSentimentRequest, options?: RequestOptions): ApiPromise<XMarketSentimentResponse, XTwitterStocks.GetXMarketSentimentError>`
- **Wire**: `GET /x/stocks/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxmarketsentiment1"` [422] `Response422Getxmarketsentiment1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Getxmarketsentiment1` | `response422Getxmarketsentiment1Schema` | `src/models/unions/response422-getxmarketsentiment1.ts` |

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
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxstockexplanation1"` [422] `Response422Getxstockexplanation1` · `"error503"` [503] `unknown` · `"errorResponse2"` [504] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Getxstockexplanation1` | `response422Getxstockexplanation1Schema` | `src/models/unions/response422-getxstockexplanation1.ts` |

### getXStockRawMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXStockRawMentions(request: XTwitterStocks.GetXStockRawMentionsRequest, options?: RequestOptions): ApiPromise<XRawMentionsResponse, XTwitterStocks.GetXStockRawMentionsError>`
- **Wire**: `GET /x/stocks/v1/stock/{ticker}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXStockRawMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxstockrawmentions1"` [422] `Response422Getxstockrawmentions1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Getxstockrawmentions1` | `response422Getxstockrawmentions1Schema` | `src/models/unions/response422-getxstockrawmentions1.ts` |

### getXStockSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXStockSentiment(request: XTwitterStocks.GetXStockSentimentRequest, options?: RequestOptions): ApiPromise<XStockDetailResponse, XTwitterStocks.GetXStockSentimentError>`
- **Wire**: `GET /x/stocks/v1/stock/{ticker}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XStockDetailResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXStockSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxstocksentiment1"` [422] `Response422Getxstocksentiment1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Getxstocksentiment1` | `response422Getxstocksentiment1Schema` | `src/models/unions/response422-getxstocksentiment1.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getXTrendingCountries

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXTrendingCountries(request?: XTwitterStocks.GetXTrendingCountriesRequest, options?: RequestOptions): ApiPromise<XTrendingCountry[], XTwitterStocks.GetXTrendingCountriesError>`
- **Wire**: `GET /x/stocks/v1/trending/countries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XTrendingCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXTrendingCountriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxtrendingcountries1"` [422] `Response422Getxtrendingcountries1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Getxtrendingcountries1` | `response422Getxtrendingcountries1Schema` | `src/models/unions/response422-getxtrendingcountries1.ts` |

### getXTrendingSectors

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXTrendingSectors(request?: XTwitterStocks.GetXTrendingSectorsRequest, options?: RequestOptions): ApiPromise<XTrendingSector[], XTwitterStocks.GetXTrendingSectorsError>`
- **Wire**: `GET /x/stocks/v1/trending/sectors`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XTrendingSector[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXTrendingSectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxtrendingsectors1"` [422] `Response422Getxtrendingsectors1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Getxtrendingsectors1` | `response422Getxtrendingsectors1Schema` | `src/models/unions/response422-getxtrendingsectors1.ts` |

### getXTrendingStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getXTrendingStocks(request?: XTwitterStocks.GetXTrendingStocksRequest, options?: RequestOptions): ApiPromise<XTrendingStock[], XTwitterStocks.GetXTrendingStocksError>`
- **Wire**: `GET /x/stocks/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XTrendingStock[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.GetXTrendingStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422Getxtrendingstocks1"` [422] `Response422Getxtrendingstocks1` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `XTwitterStocks.GetXTrendingStocksRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `type` | `query` | `Type11` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `Type11` | `type11Schema` | `src/models/unions/type11.ts` |
| `XTrendingStock` | `xTrendingStockSchema` | `src/models/xtrending-stock.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422Getxtrendingstocks1` | `response422Getxtrendingstocks1Schema` | `src/models/unions/response422-getxtrendingstocks1.ts` |

### searchXStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchXStocks(request: XTwitterStocks.SearchXStocksRequest, options?: RequestOptions): ApiPromise<XSearchResponse, XTwitterStocks.SearchXStocksError>`
- **Wire**: `GET /x/stocks/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `XSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `XTwitterStocks.SearchXStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422Searchxstocks1"` [422] `Response422Searchxstocks1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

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
| `Response422Searchxstocks1` | `response422Searchxstocks1Schema` | `src/models/unions/response422-searchxstocks1.ts` |

