<!-- Generated file — do not edit; regenerated with the SDK. -->

# FinanceSentiment — operations

Accessor: `client.financeSentiment` · Source: `src/resources/finance-sentiment.ts` · 2 operations · Request and error types: namespace `FinanceSentiment`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adanos-market-sentiment-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### analyzeSentimentText

- **Signature**: `analyzeSentimentText(request: FinanceSentiment.AnalyzeSentimentTextRequest, options?: RequestOptions): ApiPromise<SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentTextError>`
- **Wire**: `POST /analyze`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SentimentAnalyzeResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `FinanceSentiment.AnalyzeSentimentTextError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"error503"` [503] `unknown` · `"httpValidationError"` [422] `HttpValidationError` · `"error403"` [403] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FinanceSentiment.AnalyzeSentimentTextRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SentimentAnalyzeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SentimentAnalyzeRequest` | `sentimentAnalyzeRequestSchema` | `src/models/sentiment-analyze-request.ts` |
| `SentimentAnalyzeResponse` | `sentimentAnalyzeResponseSchema` | `src/models/sentiment-analyze-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### analyzeSentimentText1

- **Signature**: `analyzeSentimentText1(request: FinanceSentiment.AnalyzeSentimentText1Request, options?: RequestOptions): ApiPromise<SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentText1Error>`
- **Wire**: `POST /sentiment/v1/analyze`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SentimentAnalyzeResponse`
- **Error**: `AdanosMarketSentimentApiError` with `kind: "api"`, an instance of `FinanceSentiment.AnalyzeSentimentText1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"rateLimitError"` [429] `RateLimitError` · `"error503"` [503] `unknown` · `"httpValidationError"` [422] `HttpValidationError` · `"error403"` [403] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FinanceSentiment.AnalyzeSentimentText1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SentimentAnalyzeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SentimentAnalyzeRequest` | `sentimentAnalyzeRequestSchema` | `src/models/sentiment-analyze-request.ts` |
| `SentimentAnalyzeResponse` | `sentimentAnalyzeResponseSchema` | `src/models/sentiment-analyze-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

