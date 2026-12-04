<!-- Generated file — do not edit; regenerated with the SDK. -->

# NewsStocks — operations

Accessor: `client.newsStocks` · Source: `src/resources/news-stocks.ts` · 19 operations · Request and error types: namespace `NewsStocks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### compareNewsStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareNewsStocks(request: NewsStocks.CompareNewsStocksRequest, options?: RequestOptions): ApiPromise<NewsCompareResponse, NewsStocks.CompareNewsStocksError>`
- **Wire**: `GET /news/stocks/v1/compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.CompareNewsStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422ComparenewsstocksCompareNewsStocks"` [422] `Response422ComparenewsstocksCompareNewsStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.CompareNewsStocksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tickers` | `query` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `NewsCompareResponse` | `newsCompareResponseSchema` | `src/models/news-compare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422ComparenewsstocksCompareNewsStocks` | `response422ComparenewsstocksCompareNewsStocksSchema` | `src/models/unions/response422-comparenewsstocks-compare-news-stocks.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request: NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsCompareResponse, NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /compare`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsCompareResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422ComparenewsstocksCompareNewsStocks"` [422] `Response422ComparenewsstocksCompareNewsStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"compareLimitError"` [400] `CompareLimitError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tickers` | `query` | `string` | yes |
| `from` | `query` | `string` (date) | no |
| `to` | `query` | `string` (date) | no |
| `days` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsCompareResponse` | `newsCompareResponseSchema` | `src/models/news-compare-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422ComparenewsstocksCompareNewsStocks` | `response422ComparenewsstocksCompareNewsStocksSchema` | `src/models/unions/response422-comparenewsstocks-compare-news-stocks.ts` |
| `CompareLimitError` | `compareLimitErrorSchema` | `src/models/compare-limit-error.ts` |

### getNewsMarketSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsMarketSentiment(request?: NewsStocks.GetNewsMarketSentimentRequest, options?: RequestOptions): ApiPromise<NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentError>`
- **Wire**: `GET /news/stocks/v1/market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsMarketSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsmarketsentimentGetNewsMarketSentiment"` [422] `Response422GetnewsmarketsentimentGetNewsMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsMarketSentimentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `NewsMarketSentimentResponse` | `newsMarketSentimentResponseSchema` | `src/models/news-market-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsmarketsentimentGetNewsMarketSentiment` | `response422GetnewsmarketsentimentGetNewsMarketSentimentSchema` | `src/models/unions/response422-getnewsmarketsentiment-get-news-market-sentiment.ts` |

### getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /market-sentiment`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsMarketSentimentResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsmarketsentimentGetNewsMarketSentiment"` [422] `Response422GetnewsmarketsentimentGetNewsMarketSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `from` | `query` | `string` (date) | no |
| `to` | `query` | `string` (date) | no |
| `days` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsMarketSentimentResponse` | `newsMarketSentimentResponseSchema` | `src/models/news-market-sentiment-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsmarketsentimentGetNewsMarketSentiment` | `response422GetnewsmarketsentimentGetNewsMarketSentimentSchema` | `src/models/unions/response422-getnewsmarketsentiment-get-news-market-sentiment.ts` |

### getNewsStats

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStats(options?: RequestOptions): ApiPromise<NewsStatsResponse, NewsStocks.GetNewsStatsError>`
- **Wire**: `GET /news/stocks/v1/stats`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsStatsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsStatsResponse` | `newsStatsResponseSchema` | `src/models/news-stats-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getNewsStockExplanation

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStockExplanation(request: NewsStocks.GetNewsStockExplanationRequest, options?: RequestOptions): ApiPromise<StockExplanationResponse, NewsStocks.GetNewsStockExplanationError>`
- **Wire**: `GET /news/stocks/v1/stock/{ticker}/explain`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StockExplanationResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStockExplanationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsstockexplanationGetNewsStockExplanation"` [422] `Response422GetnewsstockexplanationGetNewsStockExplanation` · `"error503"` [503] `unknown` · `"errorResponse2"` [504] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsStockExplanationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StockExplanationResponse` | `stockExplanationResponseSchema` | `src/models/stock-explanation-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsstockexplanationGetNewsStockExplanation` | `response422GetnewsstockexplanationGetNewsStockExplanationSchema` | `src/models/unions/response422-getnewsstockexplanation-get-news-stock-explanation.ts` |

### getNewsStockExplanation1

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStockExplanation1(request: NewsStocks.GetNewsStockExplanation1Request, options?: RequestOptions): ApiPromise<StockExplanationResponse, NewsStocks.GetNewsStockExplanation1Error>`
- **Wire**: `GET /stock/{ticker}/explain`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StockExplanationResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStockExplanation1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsstockexplanationGetNewsStockExplanation"` [422] `Response422GetnewsstockexplanationGetNewsStockExplanation` · `"error503"` [503] `unknown` · `"errorResponse2"` [504] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsStockExplanation1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StockExplanationResponse` | `stockExplanationResponseSchema` | `src/models/stock-explanation-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsstockexplanationGetNewsStockExplanation` | `response422GetnewsstockexplanationGetNewsStockExplanationSchema` | `src/models/unions/response422-getnewsstockexplanation-get-news-stock-explanation.ts` |

### getNewsStockMentions

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStockMentions(request: NewsStocks.GetNewsStockMentionsRequest, options?: RequestOptions): ApiPromise<NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsError>`
- **Wire**: `GET /news/stocks/v1/stock/{ticker}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStockMentionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsstockmentionsGetNewsStockMentions"` [422] `Response422GetnewsstockmentionsGetNewsStockMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsStockMentionsRequest` (5):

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
| `NewsRawMentionsResponse` | `newsRawMentionsResponseSchema` | `src/models/news-raw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsstockmentionsGetNewsStockMentions` | `response422GetnewsstockmentionsGetNewsStockMentionsSchema` | `src/models/unions/response422-getnewsstockmentions-get-news-stock-mentions.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi(request: NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /stock/{ticker}/mentions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsRawMentionsResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsstockmentionsGetNewsStockMentions"` [422] `Response422GetnewsstockmentionsGetNewsStockMentions` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes | — |
| `from` | `query` | `string` (date) | no | — |
| `to` | `query` | `string` (date) | no | — |
| `days` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `50` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsRawMentionsResponse` | `newsRawMentionsResponseSchema` | `src/models/news-raw-mentions-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsstockmentionsGetNewsStockMentions` | `response422GetnewsstockmentionsGetNewsStockMentionsSchema` | `src/models/unions/response422-getnewsstockmentions-get-news-stock-mentions.ts` |

### getNewsStockSentiment

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStockSentiment(request: NewsStocks.GetNewsStockSentimentRequest, options?: RequestOptions): ApiPromise<NewsStockSentiment, NewsStocks.GetNewsStockSentimentError>`
- **Wire**: `GET /news/stocks/v1/stock/{ticker}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsStockSentiment`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStockSentimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsstocksentimentGetNewsStockSentiment"` [422] `Response422GetnewsstocksentimentGetNewsStockSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsStockSentimentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |
| `from` | `query` | `From` | no |
| `to` | `query` | `To` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `NewsStockSentiment` | `newsStockSentimentSchema` | `src/models/news-stock-sentiment.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsstocksentimentGetNewsStockSentiment` | `response422GetnewsstocksentimentGetNewsStockSentimentSchema` | `src/models/unions/response422-getnewsstocksentiment-get-news-stock-sentiment.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request: NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsStockSentiment, NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /stock/{ticker}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsStockSentiment`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewsstocksentimentGetNewsStockSentiment"` [422] `Response422GetnewsstocksentimentGetNewsStockSentiment` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"unsupportedAssetError"` [404] `UnsupportedAssetError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ticker` | `path` | `string` | yes |
| `from` | `query` | `string` (date) | no |
| `to` | `query` | `string` (date) | no |
| `days` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsStockSentiment` | `newsStockSentimentSchema` | `src/models/news-stock-sentiment.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewsstocksentimentGetNewsStockSentiment` | `response422GetnewsstocksentimentGetNewsStockSentimentSchema` | `src/models/unions/response422-getnewsstocksentiment-get-news-stock-sentiment.ts` |
| `UnsupportedAssetError` | `unsupportedAssetErrorSchema` | `src/models/unsupported-asset-error.ts` |

### getNewsTrendingCountries

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsTrendingCountries(request?: NewsStocks.GetNewsTrendingCountriesRequest, options?: RequestOptions): ApiPromise<NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesError>`
- **Wire**: `GET /news/stocks/v1/trending/countries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsTrendingCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsTrendingCountriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewstrendingcountriesGetNewsTrendingCountries"` [422] `Response422GetnewstrendingcountriesGetNewsTrendingCountries` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsTrendingCountriesRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `source` | `query` | `Source` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `Source` | `sourceSchema` | `src/models/unions/source.ts` |
| `NewsTrendingCountry` | `newsTrendingCountrySchema` | `src/models/news-trending-country.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewstrendingcountriesGetNewsTrendingCountries` | `response422GetnewstrendingcountriesGetNewsTrendingCountriesSchema` | `src/models/unions/response422-getnewstrendingcountries-get-news-trending-countries.ts` |

### getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /trending/countries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsTrendingCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewstrendingcountriesGetNewsTrendingCountries"` [422] `Response422GetnewstrendingcountriesGetNewsTrendingCountries` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `string` (date) | no | — |
| `to` | `query` | `string` (date) | no | — |
| `days` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `source` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsTrendingCountry` | `newsTrendingCountrySchema` | `src/models/news-trending-country.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewstrendingcountriesGetNewsTrendingCountries` | `response422GetnewstrendingcountriesGetNewsTrendingCountriesSchema` | `src/models/unions/response422-getnewstrendingcountries-get-news-trending-countries.ts` |

### getNewsTrendingSectors

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsTrendingSectors(request?: NewsStocks.GetNewsTrendingSectorsRequest, options?: RequestOptions): ApiPromise<NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsError>`
- **Wire**: `GET /news/stocks/v1/trending/sectors`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsTrendingSector[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsTrendingSectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewstrendingsectorsGetNewsTrendingSectors"` [422] `Response422GetnewstrendingsectorsGetNewsTrendingSectors` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsTrendingSectorsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `source` | `query` | `Source` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `Source` | `sourceSchema` | `src/models/unions/source.ts` |
| `NewsTrendingSector` | `newsTrendingSectorSchema` | `src/models/news-trending-sector.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewstrendingsectorsGetNewsTrendingSectors` | `response422GetnewstrendingsectorsGetNewsTrendingSectorsSchema` | `src/models/unions/response422-getnewstrendingsectors-get-news-trending-sectors.ts` |

### getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /trending/sectors`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsTrendingSector[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewstrendingsectorsGetNewsTrendingSectors"` [422] `Response422GetnewstrendingsectorsGetNewsTrendingSectors` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `string` (date) | no | — |
| `to` | `query` | `string` (date) | no | — |
| `days` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `source` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsTrendingSector` | `newsTrendingSectorSchema` | `src/models/news-trending-sector.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewstrendingsectorsGetNewsTrendingSectors` | `response422GetnewstrendingsectorsGetNewsTrendingSectorsSchema` | `src/models/unions/response422-getnewstrendingsectors-get-news-trending-sectors.ts` |

### getNewsTrendingStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsTrendingStocks(request?: NewsStocks.GetNewsTrendingStocksRequest, options?: RequestOptions): ApiPromise<NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksError>`
- **Wire**: `GET /news/stocks/v1/trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsTrendingStock[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsTrendingStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewstrendingstocksGetNewsTrendingStocks"` [422] `Response422GetnewstrendingstocksGetNewsTrendingStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsTrendingStocksRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `From` | no | — |
| `to` | `query` | `To` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `type` | `query` | `TypeGetNewsTrendingStocksAnyOf` | no | — |
| `source` | `query` | `Source` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `From` | `fromSchema` | `src/models/unions/from.ts` |
| `To` | `toSchema` | `src/models/unions/to.ts` |
| `TypeGetNewsTrendingStocksAnyOf` | `typeGetNewsTrendingStocksAnyOfSchema` | `src/models/unions/type-get-news-trending-stocks-any-of.ts` |
| `Source` | `sourceSchema` | `src/models/unions/source.ts` |
| `NewsTrendingStock` | `newsTrendingStockSchema` | `src/models/news-trending-stock.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewstrendingstocksGetNewsTrendingStocks` | `response422GetnewstrendingstocksGetNewsTrendingStocksSchema` | `src/models/unions/response422-getnewstrendingstocks-get-news-trending-stocks.ts` |

### getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise<NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError>`
- **Wire**: `GET /trending`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsTrendingStock[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"historicalLimitError"` [403] `HistoricalLimitError` · `"rateLimitError"` [429] `RateLimitError` · `"response422GetnewstrendingstocksGetNewsTrendingStocks"` [422] `Response422GetnewstrendingstocksGetNewsTrendingStocks` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"error404"` [404] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `from` | `query` | `string` (date) | no | — |
| `to` | `query` | `string` (date) | no | — |
| `days` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |
| `type` | `query` | `TypeGetNewsTrendingStocks` | no | — |
| `source` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeGetNewsTrendingStocks` | `typeGetNewsTrendingStocksSchema` | `src/models/type-get-news-trending-stocks.ts` |
| `NewsTrendingStock` | `newsTrendingStockSchema` | `src/models/news-trending-stock.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `HistoricalLimitError` | `historicalLimitErrorSchema` | `src/models/historical-limit-error.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422GetnewstrendingstocksGetNewsTrendingStocks` | `response422GetnewstrendingstocksGetNewsTrendingStocksSchema` | `src/models/unions/response422-getnewstrendingstocks-get-news-trending-stocks.ts` |

### searchNewsStocks

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchNewsStocks(request: NewsStocks.SearchNewsStocksRequest, options?: RequestOptions): ApiPromise<NewsSearchResponse, NewsStocks.SearchNewsStocksError>`
- **Wire**: `GET /news/stocks/v1/search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.SearchNewsStocksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchnewsstocksSearchNewsStocks"` [422] `Response422SearchnewsstocksSearchNewsStocks` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.SearchNewsStocksRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsSearchResponse` | `newsSearchResponseSchema` | `src/models/news-search-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422SearchnewsstocksSearchNewsStocks` | `response422SearchnewsstocksSearchNewsStocksSchema` | `src/models/unions/response422-searchnewsstocks-search-news-stocks.ts` |

### searchNewsStocks1

- **Server**: `defaultAdanosMarketSentimentApiDocumentationHealthCheckApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchNewsStocks1(request: NewsStocks.SearchNewsStocks1Request, options?: RequestOptions): ApiPromise<NewsSearchResponse, NewsStocks.SearchNewsStocks1Error>`
- **Wire**: `GET /search`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `NewsSearchResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `NewsStocks.SearchNewsStocks1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"errorResponse2"` [503] `ErrorResponse` · `"errorResponse3"` [504] `ErrorResponse` · `"response422SearchnewsstocksSearchNewsStocks"` [422] `Response422SearchnewsstocksSearchNewsStocks` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NewsStocks.SearchNewsStocks1Request` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `q` | `query` | `string` | yes | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `NewsSearchResponse` | `newsSearchResponseSchema` | `src/models/news-search-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `Response422SearchnewsstocksSearchNewsStocks` | `response422SearchnewsstocksSearchNewsStocksSchema` | `src/models/unions/response422-searchnewsstocks-search-news-stocks.ts` |

