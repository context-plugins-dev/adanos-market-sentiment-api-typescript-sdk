<!-- Generated file — do not edit; regenerated with the SDK. -->

# RedditStocks — operations

Accessor: `client.redditStocks` · Source: `src/resources/reddit-stocks.ts` · 10 operations · Request and error types: namespace `RedditStocks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### compareStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareStocks(request: RedditStocks.CompareStocksRequest, options?: RequestOptions): ApiPromise<CompareResponse, RedditStocks.CompareStocksError>`
- **Wire**: `GET /reddit/stocks/v1/compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.CompareStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422ComparestocksCompareStocks"` [422] `Response422ComparestocksCompareStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.CompareStocksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tickers` | `query` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `CompareResponse` | `compareResponseSchema` | `src/models/compare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422ComparestocksCompareStocks` | `response422ComparestocksCompareStocksSchema` | `src/models/unions/response422-comparestocks-compare-stocks.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getRedditMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRedditMarketSentiment(request?: RedditStocks.GetRedditMarketSentimentRequest, options?: RequestOptions): ApiPromise<RedditMarketSentimentResponse, RedditStocks.GetRedditMarketSentimentError>`
- **Wire**: `GET /reddit/stocks/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RedditMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetRedditMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetredditmarketsentimentGetRedditMarketSentiment"` [422] `Response422GetredditmarketsentimentGetRedditMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetRedditMarketSentimentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `RedditMarketSentimentResponse` | `redditMarketSentimentResponseSchema` | `src/models/reddit-market-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetredditmarketsentimentGetRedditMarketSentiment` | `response422GetredditmarketsentimentGetRedditMarketSentimentSchema` | `src/models/unions/response422-getredditmarketsentiment-get-reddit-market-sentiment.ts` |

### getStats

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStats(options?: RequestOptions): ApiPromise<RedditStatsResponse, RedditStocks.GetStatsError>`
- **Wire**: `GET /reddit/stocks/v1/stats`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RedditStatsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `RedditStatsResponse` | `redditStatsResponseSchema` | `src/models/reddit-stats-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |

### getStockExplanation

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStockExplanation(request: RedditStocks.GetStockExplanationRequest, options?: RequestOptions): ApiPromise<StockExplanationResponse, RedditStocks.GetStockExplanationError>`
- **Wire**: `GET /reddit/stocks/v1/stock/{ticker}/explain`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StockExplanationResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetStockExplanationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetstockexplanationGetStockExplanation"` [422] `Response422GetstockexplanationGetStockExplanation` · `"error503"` [503] `unknown` · `"errorResponse2"` [504] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetStockExplanationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StockExplanationResponse` | `stockExplanationResponseSchema` | `src/models/stock-explanation-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetstockexplanationGetStockExplanation` | `response422GetstockexplanationGetStockExplanationSchema` | `src/models/unions/response422-getstockexplanation-get-stock-explanation.ts` |

### getStockRawMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStockRawMentions(request: RedditStocks.GetStockRawMentionsRequest, options?: RequestOptions): ApiPromise<RedditRawMentionsResponse, RedditStocks.GetStockRawMentionsError>`
- **Wire**: `GET /reddit/stocks/v1/stock/{ticker}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RedditRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetStockRawMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetstockrawmentionsGetStockRawMentions"` [422] `Response422GetstockrawmentionsGetStockRawMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetStockRawMentionsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `ticker` | `path` | — | `string` | yes | — |
| `from` | `query` | — | `From` | no | — |
| `to` | `query` | — | `To` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `includeInherited` | `query` | `include_inherited` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `RedditRawMentionsResponse` | `redditRawMentionsResponseSchema` | `src/models/reddit-raw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetstockrawmentionsGetStockRawMentions` | `response422GetstockrawmentionsGetStockRawMentionsSchema` | `src/models/unions/response422-getstockrawmentions-get-stock-raw-mentions.ts` |

### getStockSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStockSentiment(request: RedditStocks.GetStockSentimentRequest, options?: RequestOptions): ApiPromise<StockSentiment, RedditStocks.GetStockSentimentError>`
- **Wire**: `GET /reddit/stocks/v1/stock/{ticker}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StockSentiment`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetStockSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetstocksentimentGetStockSentiment"` [422] `Response422GetstocksentimentGetStockSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetStockSentimentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `StockSentiment` | `stockSentimentSchema` | `src/models/stock-sentiment.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetstocksentimentGetStockSentiment` | `response422GetstocksentimentGetStockSentimentSchema` | `src/models/unions/response422-getstocksentiment-get-stock-sentiment.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getTrendingCountries

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTrendingCountries(request?: RedditStocks.GetTrendingCountriesRequest, options?: RequestOptions): ApiPromise<TrendingCountry[], RedditStocks.GetTrendingCountriesError>`
- **Wire**: `GET /reddit/stocks/v1/trending/countries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrendingCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetTrendingCountriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GettrendingcountriesGetTrendingCountries"` [422] `Response422GettrendingcountriesGetTrendingCountries` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetTrendingCountriesRequest` (4):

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
| `TrendingCountry` | `trendingCountrySchema` | `src/models/trending-country.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GettrendingcountriesGetTrendingCountries` | `response422GettrendingcountriesGetTrendingCountriesSchema` | `src/models/unions/response422-gettrendingcountries-get-trending-countries.ts` |

### getTrendingSectors

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTrendingSectors(request?: RedditStocks.GetTrendingSectorsRequest, options?: RequestOptions): ApiPromise<TrendingSector[], RedditStocks.GetTrendingSectorsError>`
- **Wire**: `GET /reddit/stocks/v1/trending/sectors`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrendingSector[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetTrendingSectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GettrendingsectorsGetTrendingSectors"` [422] `Response422GettrendingsectorsGetTrendingSectors` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetTrendingSectorsRequest` (4):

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
| `TrendingSector` | `trendingSectorSchema` | `src/models/trending-sector.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GettrendingsectorsGetTrendingSectors` | `response422GettrendingsectorsGetTrendingSectorsSchema` | `src/models/unions/response422-gettrendingsectors-get-trending-sectors.ts` |

### getTrendingStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTrendingStocks(request?: RedditStocks.GetTrendingStocksRequest, options?: RequestOptions): ApiPromise<TrendingStock[], RedditStocks.GetTrendingStocksError>`
- **Wire**: `GET /reddit/stocks/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrendingStock[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.GetTrendingStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GettrendingstocksGetTrendingStocks"` [422] `Response422GettrendingstocksGetTrendingStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.GetTrendingStocksRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `type` | `query` | `TypeGetTrendingStocks` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `TypeGetTrendingStocks` | `typeGetTrendingStocksSchema` | `src/models/unions/type-get-trending-stocks.ts` |
| `TrendingStock` | `trendingStockSchema` | `src/models/trending-stock.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GettrendingstocksGetTrendingStocks` | `response422GettrendingstocksGetTrendingStocksSchema` | `src/models/unions/response422-gettrendingstocks-get-trending-stocks.ts` |

### searchStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchStocks(request: RedditStocks.SearchStocksRequest, options?: RequestOptions): ApiPromise<SearchResponse, RedditStocks.SearchStocksError>`
- **Wire**: `GET /reddit/stocks/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `RedditStocks.SearchStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchstocksSearchStocks"` [422] `Response422SearchstocksSearchStocks` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RedditStocks.SearchStocksRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchResponse` | `searchResponseSchema` | `src/models/search-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422SearchstocksSearchStocks` | `response422SearchstocksSearchStocksSchema` | `src/models/unions/response422-searchstocks-search-stocks.ts` |

