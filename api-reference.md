# Reference

> Source: [AdanosMarketSentimentApiClient](src/client.ts)

## FinanceSentiment

> Source: [FinanceSentiment](src/resources/finance-sentiment.ts)

<details>
<summary><code>analyzeSentimentText(request: FinanceSentiment.AnalyzeSentimentTextRequest, options?: RequestOptions): ApiPromise&lt;SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentTextError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Professional account required.** Free and Hobby accounts cannot use this endpoint.

Analyze a single financial or trading text using the Adanos finance-tuned sentiment engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.financeSentiment.analyzeSentimentText({
    body: { text: "TSLA looks like a short squeeze setup, loading calls" },
  });
  // TODO: Handle 'response' of type SentimentAnalyzeResponse
} catch (err) {
  // TODO: Handle 'err' of type FinanceSentiment.AnalyzeSentimentTextError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.financeSentiment
  .analyzeSentimentText({ body: { text: "TSLA looks like a short squeeze setup, loading calls" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SentimentAnalyzeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SentimentAnalyzeRequest](src/models/sentiment-analyze-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.financeSentiment.analyzeSentimentText(request)`

- **OnSuccess**: <code>[SentimentAnalyzeResponse](src/models/sentiment-analyze-response.ts)</code>
- **OnError**: throws <code>[FinanceSentiment.AnalyzeSentimentTextError](src/resources/finance-sentiment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.financeSentiment.analyzeSentimentText(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentTextError&gt;</code>, with `result.value` of type <code>[SentimentAnalyzeResponse](src/models/sentiment-analyze-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>analyzeSentimentText1(request: FinanceSentiment.AnalyzeSentimentText1Request, options?: RequestOptions): ApiPromise&lt;SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentText1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Professional account required.** Free and Hobby accounts cannot use this endpoint.

Returns the sentiment of one financial text, such as a news headline or a sentence about a company. Pass `target` (for example `Apple` or `AAPL`) to get the sentiment for that company. Scored by Adanos News Sentiment 5.5, our own model built for financial news.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.financeSentiment.analyzeSentimentText1({
    body: { text: "Apple beats earnings estimates and raises its dividend" },
  });
  // TODO: Handle 'response' of type SentimentAnalyzeResponse
} catch (err) {
  // TODO: Handle 'err' of type FinanceSentiment.AnalyzeSentimentText1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.financeSentiment
  .analyzeSentimentText1({ body: { text: "Apple beats earnings estimates and raises its dividend" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SentimentAnalyzeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SentimentAnalyzeRequest](src/models/sentiment-analyze-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.financeSentiment.analyzeSentimentText1(request)`

- **OnSuccess**: <code>[SentimentAnalyzeResponse](src/models/sentiment-analyze-response.ts)</code>
- **OnError**: throws <code>[FinanceSentiment.AnalyzeSentimentText1Error](src/resources/finance-sentiment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.financeSentiment.analyzeSentimentText1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SentimentAnalyzeResponse, FinanceSentiment.AnalyzeSentimentText1Error&gt;</code>, with `result.value` of type <code>[SentimentAnalyzeResponse](src/models/sentiment-analyze-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HealthCheck

> Source: [HealthCheck](src/resources/health-check.ts)

<details>
<summary><code>getHealth(options?: RequestOptions): ApiPromise&lt;HealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shows whether Reddit Stocks data collection is running and when it last ran. No API key needed.

`scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`, `/stock/{ticker}` or `/search`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.healthCheck.getHealth();
  // TODO: Handle 'response' of type HealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.healthCheck.getHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.healthCheck.getHealth()`

- **OnSuccess**: <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.healthCheck.getHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsHealth(options?: RequestOptions): ApiPromise&lt;HealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shows whether News data collection is running and when it last ran. No API key needed.

`scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`, `/stock/{ticker}` or `/search`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.healthCheck.getNewsHealth();
  // TODO: Handle 'response' of type HealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.healthCheck.getNewsHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.healthCheck.getNewsHealth()`

- **OnSuccess**: <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.healthCheck.getNewsHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketHealth(options?: RequestOptions): ApiPromise&lt;PolymarketHealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shows whether Polymarket data collection is running and when it last ran. No API key needed.

`scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`, `/stock/{ticker}` or `/search`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.healthCheck.getPolymarketHealth();
  // TODO: Handle 'response' of type PolymarketHealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.healthCheck.getPolymarketHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketHealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.healthCheck.getPolymarketHealth()`

- **OnSuccess**: <code>[PolymarketHealthResponse](src/models/polymarket-health-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.healthCheck.getPolymarketHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketHealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[PolymarketHealthResponse](src/models/polymarket-health-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoHealth(options?: RequestOptions): ApiPromise&lt;CryptoHealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shows whether Reddit Crypto data collection is running and when it last ran. No API key needed.

`scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`, `/token/{symbol}` or `/search`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.healthCheck.getRedditCryptoHealth();
  // TODO: Handle 'response' of type CryptoHealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.healthCheck.getRedditCryptoHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoHealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.healthCheck.getRedditCryptoHealth()`

- **OnSuccess**: <code>[CryptoHealthResponse](src/models/crypto-health-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.healthCheck.getRedditCryptoHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoHealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[CryptoHealthResponse](src/models/crypto-health-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRootHealth(options?: RequestOptions): ApiPromise&lt;RootHealthResponse, HealthCheck.GetRootHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks the database and data collection for every platform in one call.

No API key needed. This check is slower than the per-platform `/health`
endpoints, so poll those for routine monitoring.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.healthCheck.getRootHealth();
  // TODO: Handle 'response' of type RootHealthResponse
} catch (err) {
  // TODO: Handle 'err' of type HealthCheck.GetRootHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.healthCheck.getRootHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RootHealthResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.healthCheck.getRootHealth()`

- **OnSuccess**: <code>[RootHealthResponse](src/models/root-health-response.ts)</code>
- **OnError**: throws <code>[HealthCheck.GetRootHealthError](src/resources/health-check.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.healthCheck.getRootHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RootHealthResponse, HealthCheck.GetRootHealthError&gt;</code>, with `result.value` of type <code>[RootHealthResponse](src/models/root-health-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXHealth(options?: RequestOptions): ApiPromise&lt;XHealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shows whether X/Twitter data collection is running and when it last ran. No API key needed.

`scheduler.last_scrape` is the time of the most recent collection. For data, use `/trending`, `/stock/{ticker}` or `/search`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.healthCheck.getXHealth();
  // TODO: Handle 'response' of type XHealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.healthCheck.getXHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XHealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.healthCheck.getXHealth()`

- **OnSuccess**: <code>[XHealthResponse](src/models/xhealth-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.healthCheck.getXHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XHealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[XHealthResponse](src/models/xhealth-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NewsStocks

> Source: [NewsStocks](src/resources/news-stocks.ts)

<details>
<summary><code>compareNewsStocks(request: NewsStocks.CompareNewsStocksRequest, options?: RequestOptions): ApiPromise&lt;NewsCompareResponse, NewsStocks.CompareNewsStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare up to 10 companies side by side using news coverage.

Use it for watchlists: one compact row per ticker.
Results are sorted by `buzz_score` descending and include `trend`, `trend_history`, `source_count`, `sentiment_score`, `bullish_pct` and `bearish_pct`.
`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
Each requested ticker gets one row. Tickers without activity in the period, including unsupported ones, return zeroed metrics. Unsupported tickers have no company name; use `/search` to check support.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.compareNewsStocks({ tickers: "some example string" });
  // TODO: Handle 'response' of type NewsCompareResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.CompareNewsStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.compareNewsStocks({ tickers: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsCompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tickers</code> | <code>string</code> | Comma-separated News tickers. News company key: 1-32 ASCII letters/digits with an optional documented venue suffix, case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens, ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if assigned to that issuer; other well-formed keys return 404 on individual endpoints. One issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX, .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS, .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS, .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI, .VN, .WA. Unknown keys, ambiguous keys and known companies without activity return zero-activity entries; Compare does not distinguish these states. |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.compareNewsStocks(request)`

- **OnSuccess**: <code>[NewsCompareResponse](src/models/news-compare-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.CompareNewsStocksError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.compareNewsStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsCompareResponse, NewsStocks.CompareNewsStocksError&gt;</code>, with `result.value` of type <code>[NewsCompareResponse](src/models/news-compare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request: NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsCompareResponse, NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare multiple stock tickers side by side using the news sentiment dataset and buzz model.

Use it when you already know the tickers and want a compact ranked table instead of full detail reports.
Results are sorted by `buzz_score` descending and include `trend`, `trend_history`, `source_count`, `sentiment_score`, `bullish_pct` and `bearish_pct`.
`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi({
      tickers: "some example string",
    });
  // TODO: Handle 'response' of type NewsCompareResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi({ tickers: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsCompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tickers</code> | <code>string</code> | Comma-separated list of ticker symbols (e.g., TSLA,NVDA,AMD) |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsCompareResponse](src/models/news-compare-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.compareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsCompareResponse, NewsStocks.CompareNewsStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsCompareResponse](src/models/news-compare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsMarketSentiment(request?: NewsStocks.GetNewsMarketSentimentRequest, options?: RequestOptions): ApiPromise&lt;NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one reading for all stock news coverage: overall buzz, sentiment split, activity trend, breadth and the `drivers` behind it, ranked by `buzz_score`.

Here `buzz_score` compares overall stock news flow with its own trailing 90-day baseline:
- around `50` = normal news activity
- higher = broader coverage than usual
- lower = quieter than usual

`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsMarketSentiment();
  // TODO: Handle 'response' of type NewsMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsMarketSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsMarketSentiment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsMarketSentiment(request)`

- **OnSuccess**: <code>[NewsMarketSentimentResponse](src/models/news-market-sentiment-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsMarketSentimentError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsMarketSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentError&gt;</code>, with `result.value` of type <code>[NewsMarketSentimentResponse](src/models/news-market-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the service-level News market sentiment snapshot across all tracked stocks when you want a single News-wide market state instead of per-ticker rankings.
It includes service-wide buzz, sentiment split, activity trend, breadth metrics and the top drivers by current `buzz_score`.

`buzz_score` here means relative News market heat, not pure bullishness.
It measures how hot overall stock news flow is versus News' own trailing 90-day baseline:
- around `50` = normal news activity
- higher = broader coverage than usual
- lower = quieter than usual

`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi();
  // TODO: Handle 'response' of type NewsMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsMarketSentimentResponse](src/models/news-market-sentiment-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsMarketSentimentResponse, NewsStocks.GetNewsMarketSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsMarketSentimentResponse](src/models/news-market-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStats(options?: RequestOptions): ApiPromise&lt;NewsStatsResponse, NewsStocks.GetNewsStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns high-level coverage statistics for the news stocks dataset.

Includes:
- total mention rows stored
- distinct tickers with news data
- today's UTC mention and distinct ticker counts
- total supported tickers in the reference universe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsStats();
  // TODO: Handle 'response' of type NewsStatsResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsStatsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStats()`

- **OnSuccess**: <code>[NewsStatsResponse](src/models/news-stats-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStatsError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsStatsResponse, NewsStocks.GetNewsStatsError&gt;</code>, with `result.value` of type <code>[NewsStatsResponse](src/models/news-stats-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStockExplanation(request: NewsStocks.GetNewsStockExplanationRequest, options?: RequestOptions): ApiPromise&lt;StockExplanationResponse, NewsStocks.GetNewsStockExplanationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an AI-generated explanation for why a stock is trending in the news dataset, anchored to article evidence.

**Includes:**
- `explanation`: 1-2 sentence summary of why the stock is trending
- `cached`: whether this was served from cache
- `generated_at`: when the explanation was generated
- `model`: the language model that wrote the explanation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsStockExplanation({ ticker: "some example string" });
  // TODO: Handle 'response' of type StockExplanationResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStockExplanationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsStockExplanation({ ticker: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StockExplanationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | News company key: 1-32 ASCII letters/digits with an optional documented venue suffix, case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens, ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if assigned to that issuer; other well-formed keys return 404 on individual endpoints. One issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX, .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS, .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS, .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI, .VN, .WA. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStockExplanation(request)`

- **OnSuccess**: <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStockExplanationError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStockExplanation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StockExplanationResponse, NewsStocks.GetNewsStockExplanationError&gt;</code>, with `result.value` of type <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStockExplanation1(request: NewsStocks.GetNewsStockExplanation1Request, options?: RequestOptions): ApiPromise&lt;StockExplanationResponse, NewsStocks.GetNewsStockExplanation1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an AI-generated explanation for why a stock is trending in the news dataset, anchored to article evidence.

**Includes:**
- `explanation`: 1-2 sentence summary of why the stock is trending
- `cached`: whether this was served from cache
- `generated_at`: when the explanation was generated
- `model`: which LLM model generated the explanation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsStockExplanation1({ ticker: "some example string" });
  // TODO: Handle 'response' of type StockExplanationResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStockExplanation1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsStockExplanation1({ ticker: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StockExplanationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStockExplanation1(request)`

- **OnSuccess**: <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStockExplanation1Error](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStockExplanation1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StockExplanationResponse, NewsStocks.GetNewsStockExplanation1Error&gt;</code>, with `result.value` of type <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStockMentions(request: NewsStocks.GetNewsStockMentionsRequest, options?: RequestOptions): ApiPromise&lt;NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw news mention rows for a specific stock ticker within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- article-level snippets
- original timestamps
- source attribution for raw rows

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- supported tickers with no rows return `200` with `results=[]`
- unsupported tickers return `404`, regardless of the requested window or offset

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsStockMentions({ ticker: "some example string" });
  // TODO: Handle 'response' of type NewsRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStockMentionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsStockMentions({ ticker: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | News company key: 1-32 ASCII letters/digits with an optional documented venue suffix, case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens, ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if assigned to that issuer; other well-formed keys return 404 on individual endpoints. One issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX, .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS, .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS, .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI, .VN, .WA. |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw mentions to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStockMentions(request)`

- **OnSuccess**: <code>[NewsRawMentionsResponse](src/models/news-raw-mentions-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStockMentionsError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStockMentions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsError&gt;</code>, with `result.value` of type <code>[NewsRawMentionsResponse](src/models/news-raw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi(request: NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw news mention rows for a specific stock ticker within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- article-level snippets
- original timestamps
- source attribution for raw rows

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- empty result sets return `200` with `results=[]`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi({
      ticker: "some example string",
    });
  // TODO: Handle 'response' of type NewsRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi({ ticker: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw mentions to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsRawMentionsResponse](src/models/news-raw-mentions-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsRawMentionsResponse, NewsStocks.GetNewsStockMentionsAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsRawMentionsResponse](src/models/news-raw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStockSentiment(request: NewsStocks.GetNewsStockSentimentRequest, options?: RequestOptions): ApiPromise&lt;NewsStockSentiment, NewsStocks.GetNewsStockSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the news report for one stock ticker.

**Includes:**
- `buzz_score`: normalized news activity score for the selected period
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `source_count`: coverage volume and source breadth signals
- `daily_trend`: daily news activity and sentiment values
- `top_mentions`: representative recent articles from the selected period, with source attribution
- `top_sources`: top source contributors by mention count

Returns `200` with `found: false` when the ticker is supported but this service
has no qualifying data in the requested window. Returns `404` only when the
ticker is unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsStockSentiment({ ticker: "some example string" });
  // TODO: Handle 'response' of type NewsStockSentiment
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStockSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsStockSentiment({ ticker: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsStockSentiment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | News company key: 1-32 ASCII letters/digits with an optional documented venue suffix, case-insensitive. Examples: BRK, EADSY, ABX.DE. Share classes (BRK.A, BRK.B, BRK-B), hyphens, ampersands, cashtags and unknown suffixes return 422. A documented suffix resolves only if assigned to that issuer; other well-formed keys return 404 on individual endpoints. One issuer is one time series; ETFs stay separate issuers. Venue suffixes: .AE, .AS, .AT, .AX, .BA, .BD, .BK, .BO, .BR, .CA, .CL, .CN, .CO, .DE, .DU, .F, .HA, .HE, .HK, .HM, .IC, .IR, .IS, .JK, .JO, .KL, .KQ, .KS, .KW, .L, .LS, .MC, .MI, .MU, .MX, .NE, .NS, .NZ, .OL, .PA, .PR, .PS, .QA, .RO, .SA, .SAU, .SG, .SI, .SN, .SS, .ST, .SW, .SZ, .T, .TA, .TO, .TW, .TWO, .V, .VI, .VN, .WA. |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStockSentiment(request)`

- **OnSuccess**: <code>[NewsStockSentiment](src/models/news-stock-sentiment.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStockSentimentError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStockSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsStockSentiment, NewsStocks.GetNewsStockSentimentError&gt;</code>, with `result.value` of type <code>[NewsStockSentiment](src/models/news-stock-sentiment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request: NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsStockSentiment, NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the detailed news sentiment report for one stock ticker.

**Includes:**
- `buzz_score`: normalized news activity score for the selected period
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `source_count`: coverage volume and source breadth signals
- `daily_trend`: daily news activity and sentiment values
- `top_mentions`: representative recent articles from the selected period, with source attribution
- `top_sources`: top source contributors by mention count

Returns `200` with `found: false` when the ticker is supported but this service
has no qualifying data in the requested window. Returns `404` only when the
ticker is unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi({
      ticker: "some example string",
    });
  // TODO: Handle 'response' of type NewsStockSentiment
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi({ ticker: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsStockSentiment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsStockSentiment](src/models/news-stock-sentiment.ts)</code>
- **OnError**: throws <code>[NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsStockSentiment, NewsStocks.GetNewsStockSentimentAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsStockSentiment](src/models/news-stock-sentiment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsTrendingCountries(request?: NewsStocks.GetNewsTrendingCountriesRequest, options?: RequestOptions): ApiPromise&lt;NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the countries with the strongest aggregated news coverage activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the country result

Use `source` only when you want the ranking filtered to one publisher or source family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsTrendingCountries();
  // TODO: Handle 'response' of type NewsTrendingCountry[]
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsTrendingCountriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsTrendingCountries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsTrendingCountry[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>source?</code> | <code>[Source](src/models/unions/source.ts)</code> | Optional source filter (strict canonical source id or known alias) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsTrendingCountries(request)`

- **OnSuccess**: <code>[NewsTrendingCountry](src/models/news-trending-country.ts)[]</code>
- **OnError**: throws <code>[NewsStocks.GetNewsTrendingCountriesError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsTrendingCountries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesError&gt;</code>, with `result.value` of type <code>[NewsTrendingCountry](src/models/news-trending-country.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the countries with the strongest aggregated news coverage activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the country result

Use `source` only when you want the ranking filtered to one publisher or source family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi();
  // TODO: Handle 'response' of type NewsTrendingCountry[]
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsTrendingCountry[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>source?</code> | <code>string</code> | Optional source filter (strict canonical source id or known alias) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsTrendingCountry](src/models/news-trending-country.ts)[]</code>
- **OnError**: throws <code>[NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsTrendingCountry[], NewsStocks.GetNewsTrendingCountriesAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsTrendingCountry](src/models/news-trending-country.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsTrendingSectors(request?: NewsStocks.GetNewsTrendingSectorsRequest, options?: RequestOptions): ApiPromise&lt;NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the sectors with the strongest aggregated news coverage activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the sector result

Use `source` only when you want the ranking filtered to one publisher or source family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsTrendingSectors();
  // TODO: Handle 'response' of type NewsTrendingSector[]
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsTrendingSectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsTrendingSectors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsTrendingSector[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>source?</code> | <code>[Source](src/models/unions/source.ts)</code> | Optional source filter (strict canonical source id or known alias) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsTrendingSectors(request)`

- **OnSuccess**: <code>[NewsTrendingSector](src/models/news-trending-sector.ts)[]</code>
- **OnError**: throws <code>[NewsStocks.GetNewsTrendingSectorsError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsTrendingSectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsError&gt;</code>, with `result.value` of type <code>[NewsTrendingSector](src/models/news-trending-sector.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the sectors with the strongest aggregated news coverage activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `source_count`: coverage volume and breadth signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the sector result

Use `source` only when you want the ranking filtered to one publisher or source family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi();
  // TODO: Handle 'response' of type NewsTrendingSector[]
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsTrendingSector[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>source?</code> | <code>string</code> | Optional source filter (strict canonical source id or known alias) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsTrendingSector](src/models/news-trending-sector.ts)[]</code>
- **OnError**: throws <code>[NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsTrendingSector[], NewsStocks.GetNewsTrendingSectorsAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsTrendingSector](src/models/news-trending-sector.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsTrendingStocks(request?: NewsStocks.GetNewsTrendingStocksRequest, options?: RequestOptions): ApiPromise&lt;NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stocks with the strongest news coverage activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `source_count`: coverage volume and source breadth signals
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the live final value describes today so far and can differ from the selected-period `buzz_score`; missing days are `0.0`

Use `source` only when you want the ranking filtered to one publisher or source family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.getNewsTrendingStocks();
  // TODO: Handle 'response' of type NewsTrendingStock[]
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsTrendingStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks.getNewsTrendingStocks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsTrendingStock[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>type?</code> | <code>[TypeGetNewsTrendingStocksAnyOf](src/models/unions/type-get-news-trending-stocks-any-of.ts)</code> | Filter by asset type. Omit or use 'all' for all assets. |
| <code>source?</code> | <code>[Source](src/models/unions/source.ts)</code> | Optional source filter (strict canonical source id or known alias) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsTrendingStocks(request)`

- **OnSuccess**: <code>[NewsTrendingStock](src/models/news-trending-stock.ts)[]</code>
- **OnError**: throws <code>[NewsStocks.GetNewsTrendingStocksError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsTrendingStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksError&gt;</code>, with `result.value` of type <code>[NewsTrendingStock](src/models/news-trending-stock.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request?: NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiRequest, options?: RequestOptions): ApiPromise&lt;NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stocks with the strongest news coverage activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `source_count`: coverage volume and source breadth signals
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the live final value describes today so far and can differ from the selected-period `buzz_score`; missing days are `0.0`

Use `source` only when you want the ranking filtered to one publisher or source family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.newsStocks.getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi();
  // TODO: Handle 'response' of type NewsTrendingStock[]
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsTrendingStock[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>type?</code> | <code>[TypeGetNewsTrendingStocks](src/models/type-get-news-trending-stocks.ts)</code> | Filter by asset type. Omit or use 'all' for all assets. |
| <code>source?</code> | <code>string</code> | Optional source filter (strict canonical source id or known alias) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request)`

- **OnSuccess**: <code>[NewsTrendingStock](src/models/news-trending-stock.ts)[]</code>
- **OnError**: throws <code>[NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.getNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsTrendingStock[], NewsStocks.GetNewsTrendingStocksAdanosMarketSentimentApiDocumentationNewsStocksApiError&gt;</code>, with `result.value` of type <code>[NewsTrendingStock](src/models/news-trending-stock.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchNewsStocks(request: NewsStocks.SearchNewsStocksRequest, options?: RequestOptions): ApiPromise&lt;NewsSearchResponse, NewsStocks.SearchNewsStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search stocks by ticker, company name or alias in the News universe. Results prioritize exact ticker matches first, then prefixes, then name/alias matches and include a compact `summary` block for the last 7 UTC calendar days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.searchNewsStocks({ q: "some example string", limit: 20 });
  // TODO: Handle 'response' of type NewsSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.SearchNewsStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .searchNewsStocks({ q: "some example string", limit: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.searchNewsStocks(request)`

- **OnSuccess**: <code>[NewsSearchResponse](src/models/news-search-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.SearchNewsStocksError](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.searchNewsStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsSearchResponse, NewsStocks.SearchNewsStocksError&gt;</code>, with `result.value` of type <code>[NewsSearchResponse](src/models/news-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchNewsStocks1(request: NewsStocks.SearchNewsStocks1Request, options?: RequestOptions): ApiPromise&lt;NewsSearchResponse, NewsStocks.SearchNewsStocks1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search stocks by ticker, company name or alias in the News universe. Results prioritize exact ticker matches first, then prefixes, then name/alias matches and include a compact `summary` block for the last 7 UTC calendar days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.newsStocks.searchNewsStocks1({ q: "some example string", limit: 20 });
  // TODO: Handle 'response' of type NewsSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type NewsStocks.SearchNewsStocks1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.newsStocks
  .searchNewsStocks1({ q: "some example string", limit: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type NewsSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.newsStocks.searchNewsStocks1(request)`

- **OnSuccess**: <code>[NewsSearchResponse](src/models/news-search-response.ts)</code>
- **OnError**: throws <code>[NewsStocks.SearchNewsStocks1Error](src/resources/news-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.newsStocks.searchNewsStocks1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;NewsSearchResponse, NewsStocks.SearchNewsStocks1Error&gt;</code>, with `result.value` of type <code>[NewsSearchResponse](src/models/news-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PolymarketStocks

> Source: [PolymarketStocks](src/resources/polymarket-stocks.ts)

<details>
<summary><code>comparePolymarketStocks(request: PolymarketStocks.ComparePolymarketStocksRequest, options?: RequestOptions): ApiPromise&lt;PolymarketCompareResponse, PolymarketStocks.ComparePolymarketStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare up to 10 stock or ETF tickers side by side using Polymarket market activity.

Use it for watchlists: one compact row per ticker.
Results are sorted by `buzz_score` descending and include `trend`, `trend_history`, `trade_count`, `market_count`, `current_market_count`, `unique_traders`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_liquidity`.
`trend` is flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
Each requested ticker gets one row. Tickers are Instrument Graph keys, as on `/stock/{ticker}`; keys used before the Graph switch are not rewritten. Keys without activity in the period, including keys that are not Graph keys, return zeroed metrics. Keys that are not Graph keys have no company name; use `/search` to find a key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.comparePolymarketStocks({ tickers: "TSLA,NVDA,SKHY" });
  // TODO: Handle 'response' of type PolymarketCompareResponse
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.ComparePolymarketStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks
  .comparePolymarketStocks({ tickers: "TSLA,NVDA,SKHY" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketCompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tickers</code> | <code>string</code> | Comma-separated Instrument Graph keys (max 10), same grammar as `/stock/{ticker}`. Keys that are not Graph keys return zero-activity rows without a company name. |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.comparePolymarketStocks(request)`

- **OnSuccess**: <code>[PolymarketCompareResponse](src/models/polymarket-compare-response.ts)</code>
- **OnError**: throws <code>[PolymarketStocks.ComparePolymarketStocksError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.comparePolymarketStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketCompareResponse, PolymarketStocks.ComparePolymarketStocksError&gt;</code>, with `result.value` of type <code>[PolymarketCompareResponse](src/models/polymarket-compare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketMarketSentiment(request?: PolymarketStocks.GetPolymarketMarketSentimentRequest, options?: RequestOptions): ApiPromise&lt;PolymarketMarketSentimentResponse, PolymarketStocks.GetPolymarketMarketSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one reading for all stock-related Polymarket activity: overall buzz, sentiment split, activity trend, breadth and the `drivers` behind it, ranked by `buzz_score`.

Here `buzz_score` compares overall Polymarket stock-market activity with its own trailing 90-day baseline:
- around `50` = normal market activity
- higher = more active than usual
- lower = quieter than usual

`trend` is flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketMarketSentiment();
  // TODO: Handle 'response' of type PolymarketMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketMarketSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks.getPolymarketMarketSentiment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketMarketSentiment(request)`

- **OnSuccess**: <code>[PolymarketMarketSentimentResponse](src/models/polymarket-market-sentiment-response.ts)</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketMarketSentimentError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketMarketSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketMarketSentimentResponse, PolymarketStocks.GetPolymarketMarketSentimentError&gt;</code>, with `result.value` of type <code>[PolymarketMarketSentimentResponse](src/models/polymarket-market-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketStats(options?: RequestOptions): ApiPromise&lt;PolymarketStatsResponse, PolymarketStocks.GetPolymarketStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns high-level database coverage metrics for the Polymarket stock dataset.

Use this endpoint to understand how much market activity is indexed:
- total aggregated trade activity
- total distinct markets captured
- unique stock tickers with indexed Polymarket market rows
- currently open markets and tickers
- today's UTC trade activity, traded markets and traded tickers
- supported ticker count from the reference universe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketStats();
  // TODO: Handle 'response' of type PolymarketStatsResponse
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks.getPolymarketStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketStatsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketStats()`

- **OnSuccess**: <code>[PolymarketStatsResponse](src/models/polymarket-stats-response.ts)</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketStatsError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketStatsResponse, PolymarketStocks.GetPolymarketStatsError&gt;</code>, with `result.value` of type <code>[PolymarketStatsResponse](src/models/polymarket-stats-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketStock(request: PolymarketStocks.GetPolymarketStockRequest, options?: RequestOptions): ApiPromise&lt;PolymarketStockDetailResponse, PolymarketStocks.GetPolymarketStockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Polymarket-based sentiment and activity for one stock ticker.

The response combines:
- Period metrics for the date window defined by `from`/`to`.
- Representative market-level evidence in `top_mentions`.
- A compact current market read in `pulse`.

**Fields:**
- `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware sentiment derived from Polymarket market prices and outcomes
- `buzz_score`: normalized activity score for the selected period; both bullish and bearish activity can increase buzz
- `trend`: recent flow momentum, comparing the current 3 UTC days with the previous 3 UTC days using trades, volume, market breadth and liquidity; this is not stock price movement
- `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: period activity, breadth, observed participation and liquidity
- `daily_trend`: daily activity and sentiment values for the selected window
- `top_mentions`: representative Polymarket markets behind the ticker-level signals, including market-level `sentiment_score` and `buzz_score`
- `pulse`: compact current interpretation from the latest stored open-market snapshots

**Notes:**
- `pulse` describes the current state and does not repeat the aggregate fields. Use `top_mentions` for concrete market examples.
- `top_mentions` includes only markets observed active/open in the selected period; ranking prioritizes outcome-aware directional evidence, keeps opposing signals visible when present, then uses trade count, market status, volume and liquidity as tie-breakers.
- Prices, volume and liquidity in `top_mentions` come from the selected in-period snapshot, not necessarily the latest live market state.
- `active` indicates whether the market is currently open, so older in-period evidence can now be inactive, resolved or expired.
- `market_status` can be `tradable`, `open`, `resolved`, `expired` or `inactive`.
- For windows longer than snapshot retention, aggregate metrics still come from daily aggregates, while `top_mentions` is limited to retained market snapshots.
- `ticker` is an Instrument Graph key: a stock's company key (`SKHY` for SK hynix, `BNY`), an ETF's product key (`EWG`). Use `/search` to find a key by name or listing symbol.
- Returns `200` with `found: false` when the key is a Graph key but this service has no qualifying data in the requested window. Returns `404` when the key is not a Graph key, including keys used before the Graph switch (for example `BK`, `DAX`); there is no fallback or redirect. Returns `503` when the key lookup is unavailable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketStock({ ticker: "AAPL" });
  // TODO: Handle 'response' of type PolymarketStockDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketStockError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks.getPolymarketStock({ ticker: "AAPL" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketStockDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Instrument Graph key, case-insensitive: the company key for a stock (AAPL, BNY, BRK, SKHY), the product key for an ETF (SPY, EWG). 1-32 ASCII letters/digits with an optional documented venue suffix (SAP.DE). Share classes (BRK.A, BRK-B), cashtags and unknown suffixes return 422; other keys that are not Graph keys return 404. Listing aliases and keys used before the Graph switch are not accepted; use `/search` to find a company's key. |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketStock(request)`

- **OnSuccess**: <code>[PolymarketStockDetailResponse](src/models/polymarket-stock-detail-response.ts)</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketStockError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketStock(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketStockDetailResponse, PolymarketStocks.GetPolymarketStockError&gt;</code>, with `result.value` of type <code>[PolymarketStockDetailResponse](src/models/polymarket-stock-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketStockRawMentions(request: PolymarketStocks.GetPolymarketStockRawMentionsRequest, options?: RequestOptions): ApiPromise&lt;PolymarketRawMentionsResponse, PolymarketStocks.GetPolymarketStockRawMentionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw Polymarket market snapshot rows for a specific ticker within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- original market questions, prices, liquidity, volume, trade counters and timestamps
- outcome-aware market price sentiment for individual snapshot rows
- repeated snapshots for the same market over time

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- Graph keys with no rows return `200` with `results=[]`
- keys that are not Graph keys return `404`, regardless of the requested window or offset; `503` when the key lookup is unavailable
- The same `condition_id` can appear multiple times across different `fetched_at` snapshots
- `active` indicates whether the market is currently open, using the latest stored state for that `condition_id`; `market_status` compactly distinguishes `tradable`, `open`, `resolved`, `expired` and `inactive`
- `buy_trades` and `sell_trades` are activity counters, not bullish/bearish sentiment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketStockRawMentions({
    ticker: "TSLA",
    limit: 50,
    offset: 0,
  });
  // TODO: Handle 'response' of type PolymarketRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketStockRawMentionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks
  .getPolymarketStockRawMentions({ ticker: "TSLA", limit: 50, offset: 0 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Instrument Graph key, case-insensitive: the company key for a stock (AAPL, BNY, BRK, SKHY), the product key for an ETF (SPY, EWG). 1-32 ASCII letters/digits with an optional documented venue suffix (SAP.DE). Share classes (BRK.A, BRK-B), cashtags and unknown suffixes return 422; other keys that are not Graph keys return 404. Listing aliases and keys used before the Graph switch are not accepted; use `/search` to find a company's key. |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw Polymarket snapshot rows to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketStockRawMentions(request)`

- **OnSuccess**: <code>[PolymarketRawMentionsResponse](src/models/polymarket-raw-mentions-response.ts)</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketStockRawMentionsError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketStockRawMentions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketRawMentionsResponse, PolymarketStocks.GetPolymarketStockRawMentionsError&gt;</code>, with `result.value` of type <code>[PolymarketRawMentionsResponse](src/models/polymarket-raw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketTrendingCountries(request?: PolymarketStocks.GetPolymarketTrendingCountriesRequest, options?: RequestOptions): ApiPromise&lt;PolymarketTrendingCountry[], PolymarketStocks.GetPolymarketTrendingCountriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the countries with the strongest aggregated Polymarket prediction-market activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: activity, breadth, observed participation and liquidity signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware market sentiment signals
- `top_tickers`: up to 5 tickers driving the country result

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketTrendingCountries({ limit: 20, offset: 0 });
  // TODO: Handle 'response' of type PolymarketTrendingCountry[]
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketTrendingCountriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks
  .getPolymarketTrendingCountries({ limit: 20, offset: 0 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketTrendingCountry[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum countries to return<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketTrendingCountries(request)`

- **OnSuccess**: <code>[PolymarketTrendingCountry](src/models/polymarket-trending-country.ts)[]</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketTrendingCountriesError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketTrendingCountries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketTrendingCountry[], PolymarketStocks.GetPolymarketTrendingCountriesError&gt;</code>, with `result.value` of type <code>[PolymarketTrendingCountry](src/models/polymarket-trending-country.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketTrendingSectors(request?: PolymarketStocks.GetPolymarketTrendingSectorsRequest, options?: RequestOptions): ApiPromise&lt;PolymarketTrendingSector[], PolymarketStocks.GetPolymarketTrendingSectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the sectors with the strongest aggregated Polymarket prediction-market activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: activity, breadth, observed participation and liquidity signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware market sentiment signals
- `top_tickers`: up to 5 tickers driving the sector result

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketTrendingSectors({ limit: 20, offset: 0 });
  // TODO: Handle 'response' of type PolymarketTrendingSector[]
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketTrendingSectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks
  .getPolymarketTrendingSectors({ limit: 20, offset: 0 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketTrendingSector[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum sectors to return<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketTrendingSectors(request)`

- **OnSuccess**: <code>[PolymarketTrendingSector](src/models/polymarket-trending-sector.ts)[]</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketTrendingSectorsError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketTrendingSectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketTrendingSector[], PolymarketStocks.GetPolymarketTrendingSectorsError&gt;</code>, with `result.value` of type <code>[PolymarketTrendingSector](src/models/polymarket-trending-sector.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolymarketTrendingStocks(request?: PolymarketStocks.GetPolymarketTrendingStocksRequest, options?: RequestOptions): ApiPromise&lt;PolymarketTrendingStock[], PolymarketStocks.GetPolymarketTrendingStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stocks with the strongest Polymarket prediction-market activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking; bullish and bearish market activity can both rank highly
- `trend`: flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: outcome-aware market sentiment signals
- `trade_count`, `market_count`, `unique_traders`, `total_liquidity`: activity, breadth, observed participation and liquidity signals
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values. For a closed single-day window with an available final Daily score, the final value equals `buzz_score`; live and multi-day values can differ. Missing days are `0.0`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.getPolymarketTrendingStocks({
    limit: 20,
    offset: 0,
    type: Type.Stock,
  });
  // TODO: Handle 'response' of type PolymarketTrendingStock[]
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.GetPolymarketTrendingStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks
  .getPolymarketTrendingStocks({ limit: 20, offset: 0, type: Type.Stock })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketTrendingStock[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum stocks to return<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip<br>**Default**: 0 |
| <code>type?</code> | <code>[TypeGetPolymarketTrendingStocks](src/models/unions/type-get-polymarket-trending-stocks.ts)</code> | Filter by asset type. Omit or use 'all' for all assets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.getPolymarketTrendingStocks(request)`

- **OnSuccess**: <code>[PolymarketTrendingStock](src/models/polymarket-trending-stock.ts)[]</code>
- **OnError**: throws <code>[PolymarketStocks.GetPolymarketTrendingStocksError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.getPolymarketTrendingStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketTrendingStock[], PolymarketStocks.GetPolymarketTrendingStocksError&gt;</code>, with `result.value` of type <code>[PolymarketTrendingStock](src/models/polymarket-trending-stock.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchPolymarketStocks(request: PolymarketStocks.SearchPolymarketStocksRequest, options?: RequestOptions): ApiPromise&lt;PolymarketSearchResponse, PolymarketStocks.SearchPolymarketStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search the Instrument Graph's stocks and ETFs by key, company name, alias or listing symbol, then enrich the matches with Polymarket activity. `ticker` is the Graph key every Polymarket endpoint accepts (a stock's company key, an ETF's product key); a listing symbol such as `HXSCL` finds its company here but is not accepted by other endpoints. Results prioritize exact key matches first, then prefixes, then name/alias matches, with Polymarket trade counts breaking ties, and include a compact `summary` block for the last 7 UTC calendar days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.polymarketStocks.searchPolymarketStocks({ q: "tesla", limit: 20 });
  // TODO: Handle 'response' of type PolymarketSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type PolymarketStocks.SearchPolymarketStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.polymarketStocks.searchPolymarketStocks({ q: "tesla", limit: 20 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PolymarketSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.polymarketStocks.searchPolymarketStocks(request)`

- **OnSuccess**: <code>[PolymarketSearchResponse](src/models/polymarket-search-response.ts)</code>
- **OnError**: throws <code>[PolymarketStocks.SearchPolymarketStocksError](src/resources/polymarket-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.polymarketStocks.searchPolymarketStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PolymarketSearchResponse, PolymarketStocks.SearchPolymarketStocksError&gt;</code>, with `result.value` of type <code>[PolymarketSearchResponse](src/models/polymarket-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RedditCrypto

> Source: [RedditCrypto](src/resources/reddit-crypto.ts)

<details>
<summary><code>compareRedditCryptoTokens(request: RedditCrypto.CompareRedditCryptoTokensRequest, options?: RequestOptions): ApiPromise&lt;CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare up to 10 crypto symbols side by side over the same UTC calendar-day period.

Use it for watchlists: one compact row per symbol.
Results are sorted by `buzz_score` descending and include attributed `mentions`, `trend`, `trend_history`, `unique_posts`, `subreddit_count`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`.
`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
Each requested symbol gets one row. Symbols without activity in the period, including unsupported ones, return zeroed metrics. Unsupported symbols have no name; use `/search` to check support.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.compareRedditCryptoTokens({ symbols: "some example string" });
  // TODO: Handle 'response' of type CryptoCompareResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.CompareRedditCryptoTokensError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .compareRedditCryptoTokens({ symbols: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoCompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbols</code> | <code>string</code> | Comma-separated symbols (e.g., BTC,ETH,SOL) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.compareRedditCryptoTokens(request)`

- **OnSuccess**: <code>[CryptoCompareResponse](src/models/crypto-compare-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.CompareRedditCryptoTokensError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.compareRedditCryptoTokens(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensError&gt;</code>, with `result.value` of type <code>[CryptoCompareResponse](src/models/crypto-compare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise&lt;CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare up to 10 crypto symbols side by side over the same UTC calendar-day period.

Use it when you already know the symbols and want a compact ranked table instead of full detail reports.
Results are sorted by `buzz_score` descending and include attributed `mentions`, `trend`, `trend_history`, `unique_posts`, `subreddit_count`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`.
`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.redditCrypto.compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi({
      symbols: "some example string",
    });
  // TODO: Handle 'response' of type CryptoCompareResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi({
    symbols: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoCompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbols</code> | <code>string</code> | Comma-separated symbols (e.g., BTC,ETH,SOL) |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi(request)`

- **OnSuccess**: <code>[CryptoCompareResponse](src/models/crypto-compare-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.compareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoCompareResponse, RedditCrypto.CompareRedditCryptoTokensAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code>, with `result.value` of type <code>[CryptoCompareResponse](src/models/crypto-compare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoMarketSentiment(request?: RedditCrypto.GetRedditCryptoMarketSentimentRequest, options?: RequestOptions): ApiPromise&lt;CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one reading for all Reddit crypto discussion: overall buzz, sentiment split, activity trend, breadth and the `drivers` behind it, ranked by `buzz_score`.

Here `buzz_score` compares overall Reddit crypto discussion with its own trailing 90-day baseline:
- around `50` = normal Reddit crypto activity
- higher = more active than usual
- lower = quieter than usual

`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

`mentions` includes inherited thread-context mentions. Use raw `/mentions` without
`include_inherited` for explicit-only rows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.getRedditCryptoMarketSentiment();
  // TODO: Handle 'response' of type CryptoMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoMarketSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto.getRedditCryptoMarketSentiment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoMarketSentiment(request)`

- **OnSuccess**: <code>[CryptoMarketSentimentResponse](src/models/crypto-market-sentiment-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoMarketSentimentError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoMarketSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentError&gt;</code>, with `result.value` of type <code>[CryptoMarketSentimentResponse](src/models/crypto-market-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi(request?: RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise&lt;CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the service-level Reddit Crypto market sentiment snapshot across all tracked assets when you want a single Reddit-Crypto-wide market state instead of per-asset rankings.
It includes service-wide buzz, sentiment split, activity trend, breadth metrics and the top drivers by current `buzz_score`.

`buzz_score` here means relative Reddit Crypto market heat, not pure bullishness.
It measures how hot overall Reddit crypto discussion is versus Reddit Crypto's own trailing 90-day baseline:
- around `50` = normal Reddit crypto activity
- higher = more active than usual
- lower = quieter than usual

`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

`mentions` includes inherited thread-context mentions. Use raw `/mentions` without
`include_inherited` for explicit-only rows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.redditCrypto.getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi();
  // TODO: Handle 'response' of type CryptoMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi(request)`

- **OnSuccess**: <code>[CryptoMarketSentimentResponse](src/models/crypto-market-sentiment-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoMarketSentimentResponse, RedditCrypto.GetRedditCryptoMarketSentimentAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code>, with `result.value` of type <code>[CryptoMarketSentimentResponse](src/models/crypto-market-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoStats(options?: RequestOptions): ApiPromise&lt;CryptoStatsResponse, RedditCrypto.GetRedditCryptoStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns high-level Reddit Crypto dataset coverage metrics.

Includes:
- total mention rows stored
- number of distinct tracked symbols with data, exposed as `unique_tokens`
- today's UTC mention and distinct symbol counts, exposed as `unique_tokens_today`
- number of supported symbols, exposed as `supported_tokens`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.getRedditCryptoStats();
  // TODO: Handle 'response' of type CryptoStatsResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto.getRedditCryptoStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoStatsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoStats()`

- **OnSuccess**: <code>[CryptoStatsResponse](src/models/crypto-stats-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoStatsError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoStatsResponse, RedditCrypto.GetRedditCryptoStatsError&gt;</code>, with `result.value` of type <code>[CryptoStatsResponse](src/models/crypto-stats-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoToken(request: RedditCrypto.GetRedditCryptoTokenRequest, options?: RequestOptions): ApiPromise&lt;CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Reddit report for one crypto symbol.

**Includes:**
- `buzz_score`: normalized Reddit activity score for the selected period
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `daily_trend`: daily Reddit activity and sentiment values
- `top_mentions`: representative high-engagement Reddit posts or comments from the selected period

Returns `200` with `found: false` when the symbol is supported but this service
has no qualifying data in the requested window. Returns `404` only when the
symbol is unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.getRedditCryptoToken({ symbol: "some example string" });
  // TODO: Handle 'response' of type CryptoTokenSentiment
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .getRedditCryptoToken({ symbol: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoTokenSentiment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Crypto symbol (e.g., BTC, $ETH, SOL) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoToken(request)`

- **OnSuccess**: <code>[CryptoTokenSentiment](src/models/crypto-token-sentiment.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoTokenError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenError&gt;</code>, with `result.value` of type <code>[CryptoTokenSentiment](src/models/crypto-token-sentiment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoTokenMentions(request: RedditCrypto.GetRedditCryptoTokenMentionsRequest, options?: RequestOptions): ApiPromise&lt;CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw Reddit mention rows for a specific crypto symbol within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- post/comment-level snippets
- original timestamps
- inherited-context filtering

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- `include_inherited=false` by default
- empty result sets return `200` with `results=[]`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.getRedditCryptoTokenMentions({ symbol: "some example string" });
  // TODO: Handle 'response' of type CryptoRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoTokenMentionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .getRedditCryptoTokenMentions({ symbol: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Crypto symbol (e.g., BTC, $ETH, SOL) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw mentions to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |
| <code>includeInherited?</code> | <code>boolean</code> | Include inherited thread-context mentions in addition to direct symbol matches<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoTokenMentions(request)`

- **OnSuccess**: <code>[CryptoRawMentionsResponse](src/models/crypto-raw-mentions-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoTokenMentionsError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoTokenMentions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsError&gt;</code>, with `result.value` of type <code>[CryptoRawMentionsResponse](src/models/crypto-raw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise&lt;CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw Reddit mention rows for a specific crypto symbol within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- post/comment-level snippets
- original timestamps
- inherited-context filtering

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- `include_inherited=false` by default
- empty result sets return `200` with `results=[]`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.redditCrypto.getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(
      { symbol: "some example string" },
    );
  // TODO: Handle 'response' of type CryptoRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi({
    symbol: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Crypto symbol (e.g., BTC, $ETH, SOL) |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw mentions to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |
| <code>includeInherited?</code> | <code>boolean</code> | Include inherited thread-context mentions in addition to direct symbol matches<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(request)`

- **OnSuccess**: <code>[CryptoRawMentionsResponse](src/models/crypto-raw-mentions-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoRawMentionsResponse, RedditCrypto.GetRedditCryptoTokenMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code>, with `result.value` of type <code>[CryptoRawMentionsResponse](src/models/crypto-raw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi(request: RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise&lt;CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the detailed Reddit report for one crypto symbol.

**Includes:**
- `buzz_score`: normalized Reddit activity score for the selected period
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `daily_trend`: daily Reddit activity and sentiment values
- `top_mentions`: representative high-engagement Reddit posts or comments from the selected period

Returns `200` with `found: false` when the symbol is supported but this service
has no qualifying data in the requested window. Returns `404` only when the
symbol is unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.redditCrypto.getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi({
      symbol: "some example string",
    });
  // TODO: Handle 'response' of type CryptoTokenSentiment
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi({ symbol: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoTokenSentiment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Crypto symbol (e.g., BTC, $ETH, SOL) |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi(request)`

- **OnSuccess**: <code>[CryptoTokenSentiment](src/models/crypto-token-sentiment.ts)</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoTokenSentiment, RedditCrypto.GetRedditCryptoTokenAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code>, with `result.value` of type <code>[CryptoTokenSentiment](src/models/crypto-token-sentiment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoTrending(request?: RedditCrypto.GetRedditCryptoTrendingRequest, options?: RequestOptions): ApiPromise&lt;CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the crypto assets with the strongest Reddit discussion activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the live final value describes today so far and can differ from the selected-period `buzz_score`; missing days are `0.0`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.getRedditCryptoTrending();
  // TODO: Handle 'response' of type CryptoTrendingToken[]
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoTrendingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto.getRedditCryptoTrending().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoTrendingToken[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum tokens to return<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Pagination offset<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoTrending(request)`

- **OnSuccess**: <code>[CryptoTrendingToken](src/models/crypto-trending-token.ts)[]</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoTrendingError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoTrending(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingError&gt;</code>, with `result.value` of type <code>[CryptoTrendingToken](src/models/crypto-trending-token.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi(request?: RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiRequest, options?: RequestOptions): ApiPromise&lt;CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the crypto assets with the strongest Reddit discussion activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the live final value describes today so far and can differ from the selected-period `buzz_score`; missing days are `0.0`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.redditCrypto.getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi();
  // TODO: Handle 'response' of type CryptoTrendingToken[]
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoTrendingToken[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> (date) | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>string</code> (date) | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>days?</code> | <code>number</code> | Deprecated v1 compatibility shorthand. Prefer `from` and `to` for reproducible UTC date windows. |
| <code>limit?</code> | <code>number</code> | Maximum tokens to return<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Pagination offset<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi(request)`

- **OnSuccess**: <code>[CryptoTrendingToken](src/models/crypto-trending-token.ts)[]</code>
- **OnError**: throws <code>[RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.getRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoTrendingToken[], RedditCrypto.GetRedditCryptoTrendingAdanosMarketSentimentApiDocumentationRedditCryptoApiError&gt;</code>, with `result.value` of type <code>[CryptoTrendingToken](src/models/crypto-trending-token.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchRedditCrypto(request: RedditCrypto.SearchRedditCryptoRequest, options?: RequestOptions): ApiPromise&lt;CryptoSearchResponse, RedditCrypto.SearchRedditCryptoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search known crypto assets by symbol, name or alias. Results prioritize exact symbol matches first, then prefixes, then name/alias matches and include a compact `summary` block for the last 7 UTC calendar days.
Summary `mentions` includes inherited thread-context mentions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.searchRedditCrypto({ q: "some example string", limit: 20 });
  // TODO: Handle 'response' of type CryptoSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.SearchRedditCryptoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .searchRedditCrypto({ q: "some example string", limit: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.searchRedditCrypto(request)`

- **OnSuccess**: <code>[CryptoSearchResponse](src/models/crypto-search-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.SearchRedditCryptoError](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.searchRedditCrypto(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoSearchResponse, RedditCrypto.SearchRedditCryptoError&gt;</code>, with `result.value` of type <code>[CryptoSearchResponse](src/models/crypto-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchRedditCrypto1(request: RedditCrypto.SearchRedditCrypto1Request, options?: RequestOptions): ApiPromise&lt;CryptoSearchResponse, RedditCrypto.SearchRedditCrypto1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search known crypto assets by symbol, name or alias. Results prioritize exact symbol matches first, then prefixes, then name/alias matches and include a compact `summary` block for the last 7 UTC calendar days.
Summary `mentions` includes inherited thread-context mentions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditCrypto.searchRedditCrypto1({ q: "some example string", limit: 20 });
  // TODO: Handle 'response' of type CryptoSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditCrypto.SearchRedditCrypto1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditCrypto
  .searchRedditCrypto1({ q: "some example string", limit: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CryptoSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditCrypto.searchRedditCrypto1(request)`

- **OnSuccess**: <code>[CryptoSearchResponse](src/models/crypto-search-response.ts)</code>
- **OnError**: throws <code>[RedditCrypto.SearchRedditCrypto1Error](src/resources/reddit-crypto.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditCrypto.searchRedditCrypto1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CryptoSearchResponse, RedditCrypto.SearchRedditCrypto1Error&gt;</code>, with `result.value` of type <code>[CryptoSearchResponse](src/models/crypto-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RedditStocks

> Source: [RedditStocks](src/resources/reddit-stocks.ts)

<details>
<summary><code>compareStocks(request: RedditStocks.CompareStocksRequest, options?: RequestOptions): ApiPromise&lt;CompareResponse, RedditStocks.CompareStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare up to 10 stock or ETF tickers side by side over the same UTC calendar-day period.

Results are sorted by `buzz_score` descending and return the same core analytics used by
`/trending`: `buzz_score`, `trend`, `trend_history`, `mentions`, `unique_posts`,
`subreddit_count`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`.
`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Each requested ticker gets one row. Tickers without activity in the period, including unsupported ones, return zeroed metrics. Unsupported tickers have no company name; use `/search` to check support.

`mentions` includes inherited thread-context mentions. Use raw `/mentions` without
`include_inherited` for explicit-only rows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.compareStocks({ tickers: "TSLA,NVDA,AMD" });
  // TODO: Handle 'response' of type CompareResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.CompareStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.compareStocks({ tickers: "TSLA,NVDA,AMD" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tickers</code> | <code>string</code> | Comma-separated list of ticker symbols (e.g., TSLA,NVDA,AMD) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.compareStocks(request)`

- **OnSuccess**: <code>[CompareResponse](src/models/compare-response.ts)</code>
- **OnError**: throws <code>[RedditStocks.CompareStocksError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.compareStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CompareResponse, RedditStocks.CompareStocksError&gt;</code>, with `result.value` of type <code>[CompareResponse](src/models/compare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRedditMarketSentiment(request?: RedditStocks.GetRedditMarketSentimentRequest, options?: RequestOptions): ApiPromise&lt;RedditMarketSentimentResponse, RedditStocks.GetRedditMarketSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one reading for all Reddit stock discussion: overall buzz, sentiment split, activity trend, breadth and the `drivers` behind it, ranked by `buzz_score`.

Here `buzz_score` compares overall Reddit stock activity with its own trailing 90-day baseline:
- around `50` = normal Reddit market activity
- higher = more active than usual
- lower = quieter than usual

`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

`mentions` includes inherited thread-context mentions. Use raw `/mentions` without
`include_inherited` for explicit-only rows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getRedditMarketSentiment();
  // TODO: Handle 'response' of type RedditMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetRedditMarketSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.getRedditMarketSentiment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RedditMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getRedditMarketSentiment(request)`

- **OnSuccess**: <code>[RedditMarketSentimentResponse](src/models/reddit-market-sentiment-response.ts)</code>
- **OnError**: throws <code>[RedditStocks.GetRedditMarketSentimentError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getRedditMarketSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RedditMarketSentimentResponse, RedditStocks.GetRedditMarketSentimentError&gt;</code>, with `result.value` of type <code>[RedditMarketSentimentResponse](src/models/reddit-market-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStats(options?: RequestOptions): ApiPromise&lt;RedditStatsResponse, RedditStocks.GetStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns high-level Reddit stock dataset coverage metrics for questions like:
- how many stock mention rows are stored
- how many distinct tickers currently have Reddit data
- how many mention rows and distinct tickers are present today (UTC)
- how many supported tickers exist in the reference universe

Today's counters start at 00:00 UTC and include post, comment and inherited
thread-context mentions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getStats();
  // TODO: Handle 'response' of type RedditStatsResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.getStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RedditStatsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getStats()`

- **OnSuccess**: <code>[RedditStatsResponse](src/models/reddit-stats-response.ts)</code>
- **OnError**: throws <code>[RedditStocks.GetStatsError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RedditStatsResponse, RedditStocks.GetStatsError&gt;</code>, with `result.value` of type <code>[RedditStatsResponse](src/models/reddit-stats-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStockExplanation(request: RedditStocks.GetStockExplanationRequest, options?: RequestOptions): ApiPromise&lt;StockExplanationResponse, RedditStocks.GetStockExplanationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an AI-generated explanation for why a stock is trending on Reddit, based on recent mention data and sentiment. Explanations are cached for 6 hours.

**Includes:**
- `explanation`: 1-2 sentence summary of why the stock is trending
- `cached`: whether this was served from cache
- `generated_at`: when the explanation was generated
- `model`: the language model that wrote the explanation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getStockExplanation({ ticker: "some example string" });
  // TODO: Handle 'response' of type StockExplanationResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetStockExplanationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.getStockExplanation({ ticker: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StockExplanationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getStockExplanation(request)`

- **OnSuccess**: <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: throws <code>[RedditStocks.GetStockExplanationError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getStockExplanation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StockExplanationResponse, RedditStocks.GetStockExplanationError&gt;</code>, with `result.value` of type <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStockRawMentions(request: RedditStocks.GetStockRawMentionsRequest, options?: RequestOptions): ApiPromise&lt;RedditRawMentionsResponse, RedditStocks.GetStockRawMentionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw mention rows for a specific stock ticker within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- post/comment-level snippets
- original timestamps
- inherited-context filtering

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- `include_inherited=false` by default
- empty result sets return `200` with `results=[]`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getStockRawMentions({
    ticker: "some example string",
    limit: 50,
    offset: 0,
  });
  // TODO: Handle 'response' of type RedditRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetStockRawMentionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks
  .getStockRawMentions({ ticker: "some example string", limit: 50, offset: 0 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RedditRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw mention rows to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |
| <code>includeInherited?</code> | <code>boolean</code> | Include thread-context inherited mentions in addition to direct ticker mentions<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getStockRawMentions(request)`

- **OnSuccess**: <code>[RedditRawMentionsResponse](src/models/reddit-raw-mentions-response.ts)</code>
- **OnError**: throws <code>[RedditStocks.GetStockRawMentionsError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getStockRawMentions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RedditRawMentionsResponse, RedditStocks.GetStockRawMentionsError&gt;</code>, with `result.value` of type <code>[RedditRawMentionsResponse](src/models/reddit-raw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStockSentiment(request: RedditStocks.GetStockSentimentRequest, options?: RequestOptions): ApiPromise&lt;StockSentiment, RedditStocks.GetStockSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Reddit report for one stock ticker.

**Includes:**
- `buzz_score`: normalized Reddit activity score for the selected period
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`, `positive_count`, `negative_count`, `neutral_count`: directional sentiment signals
- `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `daily_trend`: daily Reddit activity and sentiment values
- `top_mentions`: top explicit Reddit mentions from the selected period, ranked by upvotes
- `top_subreddits`: top subreddit contributors by attributed mention count

Use raw `/mentions` without `include_inherited` for explicit-only rows.

Returns `200` with `found: false` when the ticker is supported but this service
has no qualifying data in the requested window. Returns `404` only when the
ticker is unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getStockSentiment({ ticker: "some example string" });
  // TODO: Handle 'response' of type StockSentiment
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetStockSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.getStockSentiment({ ticker: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StockSentiment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getStockSentiment(request)`

- **OnSuccess**: <code>[StockSentiment](src/models/stock-sentiment.ts)</code>
- **OnError**: throws <code>[RedditStocks.GetStockSentimentError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getStockSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StockSentiment, RedditStocks.GetStockSentimentError&gt;</code>, with `result.value` of type <code>[StockSentiment](src/models/stock-sentiment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrendingCountries(request?: RedditStocks.GetTrendingCountriesRequest, options?: RequestOptions): ApiPromise&lt;TrendingCountry[], RedditStocks.GetTrendingCountriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the countries with the strongest aggregated Reddit stock discussion in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the country result
- `trend_history`: independent daily country buzz scores, oldest to newest; length is max(requested days, 7); the live final value describes today so far and can differ from period `buzz_score`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getTrendingCountries({ limit: 10, offset: 0 });
  // TODO: Handle 'response' of type TrendingCountry[]
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetTrendingCountriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.getTrendingCountries({ limit: 10, offset: 0 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrendingCountry[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getTrendingCountries(request)`

- **OnSuccess**: <code>[TrendingCountry](src/models/trending-country.ts)[]</code>
- **OnError**: throws <code>[RedditStocks.GetTrendingCountriesError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getTrendingCountries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrendingCountry[], RedditStocks.GetTrendingCountriesError&gt;</code>, with `result.value` of type <code>[TrendingCountry](src/models/trending-country.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrendingSectors(request?: RedditStocks.GetTrendingSectorsRequest, options?: RequestOptions): ApiPromise&lt;TrendingSector[], RedditStocks.GetTrendingSectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the sectors with the strongest aggregated Reddit stock discussion in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the sector result
- `trend_history`: independent daily sector buzz scores, oldest to newest; length is max(requested days, 7); the live final value describes today so far and can differ from period `buzz_score`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getTrendingSectors({ limit: 10, offset: 0 });
  // TODO: Handle 'response' of type TrendingSector[]
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetTrendingSectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.getTrendingSectors({ limit: 10, offset: 0 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrendingSector[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getTrendingSectors(request)`

- **OnSuccess**: <code>[TrendingSector](src/models/trending-sector.ts)[]</code>
- **OnError**: throws <code>[RedditStocks.GetTrendingSectorsError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getTrendingSectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrendingSector[], RedditStocks.GetTrendingSectorsError&gt;</code>, with `result.value` of type <code>[TrendingSector](src/models/trending-sector.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrendingStocks(request?: RedditStocks.GetTrendingStocksRequest, options?: RequestOptions): ApiPromise&lt;TrendingStock[], RedditStocks.GetTrendingStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Reddit stocks with the strongest discussion activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_posts`, `subreddit_count`, `total_upvotes`: attributed volume and engagement signals, including inherited thread-context mentions
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the live final value describes today so far and can differ from the selected-period `buzz_score`; missing days are `0.0`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.getTrendingStocks({ limit: 10, offset: 0, type: Type.Stock });
  // TODO: Handle 'response' of type TrendingStock[]
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.GetTrendingStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks
  .getTrendingStocks({ limit: 10, offset: 0, type: Type.Stock })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrendingStock[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>type?</code> | <code>[TypeGetTrendingStocks](src/models/unions/type-get-trending-stocks.ts)</code> | Filter by asset type. Omit or use 'all' for all assets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.getTrendingStocks(request)`

- **OnSuccess**: <code>[TrendingStock](src/models/trending-stock.ts)[]</code>
- **OnError**: throws <code>[RedditStocks.GetTrendingStocksError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.getTrendingStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrendingStock[], RedditStocks.GetTrendingStocksError&gt;</code>, with `result.value` of type <code>[TrendingStock](src/models/trending-stock.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchStocks(request: RedditStocks.SearchStocksRequest, options?: RequestOptions): ApiPromise&lt;SearchResponse, RedditStocks.SearchStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search stocks by ticker, company name or alias. Results prioritize match relevance first (exact ticker matches, then prefixes, then name/alias matches) and include a compact summary block for the last 7 UTC calendar days. Summary mentions include inherited thread-context mentions; use raw /mentions without include_inherited for explicit-only rows.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.redditStocks.searchStocks({ q: "tesla", limit: 20 });
  // TODO: Handle 'response' of type SearchResponse
} catch (err) {
  // TODO: Handle 'err' of type RedditStocks.SearchStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.redditStocks.searchStocks({ q: "tesla", limit: 20 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.redditStocks.searchStocks(request)`

- **OnSuccess**: <code>[SearchResponse](src/models/search-response.ts)</code>
- **OnError**: throws <code>[RedditStocks.SearchStocksError](src/resources/reddit-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.redditStocks.searchStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchResponse, RedditStocks.SearchStocksError&gt;</code>, with `result.value` of type <code>[SearchResponse](src/models/search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## XTwitterStocks

> Source: [XTwitterStocks](src/resources/xtwitter-stocks.ts)

<details>
<summary><code>compareXStocks(request: XTwitterStocks.CompareXStocksRequest, options?: RequestOptions): ApiPromise&lt;XCompareResponse, XTwitterStocks.CompareXStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compare up to 10 stocks side by side using X/Twitter metrics over the same UTC calendar-day period.

Use it for watchlists: one compact row per ticker.
Results are sorted by `buzz_score` descending and include `trend`, `trend_history`, `mentions`, `unique_tweets`, `sentiment_score`, `bullish_pct`, `bearish_pct` and `total_upvotes`.
`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
Each requested ticker gets one row. Tickers without activity in the period, including unsupported ones, return zeroed metrics. Unsupported tickers have no company name; use `/search` to check support.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.compareXStocks({ tickers: "TSLA,NVDA,AMD" });
  // TODO: Handle 'response' of type XCompareResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.CompareXStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.compareXStocks({ tickers: "TSLA,NVDA,AMD" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XCompareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tickers</code> | <code>string</code> | Comma-separated list of ticker symbols (e.g., TSLA,NVDA,AMD) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.compareXStocks(request)`

- **OnSuccess**: <code>[XCompareResponse](src/models/xcompare-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.CompareXStocksError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.compareXStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XCompareResponse, XTwitterStocks.CompareXStocksError&gt;</code>, with `result.value` of type <code>[XCompareResponse](src/models/xcompare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXMarketSentiment(request?: XTwitterStocks.GetXMarketSentimentRequest, options?: RequestOptions): ApiPromise&lt;XMarketSentimentResponse, XTwitterStocks.GetXMarketSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one reading for all X/Twitter stock discussion: overall buzz, sentiment split, activity trend, breadth and the `drivers` behind it, ranked by `buzz_score`.

Here `buzz_score` compares overall X stock discussion with its own trailing 90-day baseline:
- around `50` = normal X market activity
- higher = more active than usual
- lower = quieter than usual

`trend` is activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).

Use `sentiment_score`, `bullish_pct` and `bearish_pct` for direction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXMarketSentiment();
  // TODO: Handle 'response' of type XMarketSentimentResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXMarketSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.getXMarketSentiment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XMarketSentimentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXMarketSentiment(request)`

- **OnSuccess**: <code>[XMarketSentimentResponse](src/models/xmarket-sentiment-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.GetXMarketSentimentError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXMarketSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XMarketSentimentResponse, XTwitterStocks.GetXMarketSentimentError&gt;</code>, with `result.value` of type <code>[XMarketSentimentResponse](src/models/xmarket-sentiment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXStats(options?: RequestOptions): ApiPromise&lt;XStatsResponse, XTwitterStocks.GetXStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns high-level coverage and freshness metrics for the X/Twitter dataset.

Includes:
- total X mentions in the database
- number of unique tickers with X mentions
- today's UTC X mention and distinct ticker counts
- supported ticker count from the reference universe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXStats();
  // TODO: Handle 'response' of type XStatsResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.getXStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XStatsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXStats()`

- **OnSuccess**: <code>[XStatsResponse](src/models/xstats-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.GetXStatsError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XStatsResponse, XTwitterStocks.GetXStatsError&gt;</code>, with `result.value` of type <code>[XStatsResponse](src/models/xstats-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXStockExplanation(request: XTwitterStocks.GetXStockExplanationRequest, options?: RequestOptions): ApiPromise&lt;StockExplanationResponse, XTwitterStocks.GetXStockExplanationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an AI-generated explanation for why a stock is trending on X/Twitter, anchored to tweet evidence with other platforms used only as cross-check context.

**Includes:**
- `explanation`: 1-2 sentence summary of why the stock is trending
- `cached`: whether this was served from cache
- `generated_at`: when the explanation was generated
- `model`: the language model that wrote the explanation

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXStockExplanation({ ticker: "some example string" });
  // TODO: Handle 'response' of type StockExplanationResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXStockExplanationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks
  .getXStockExplanation({ ticker: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StockExplanationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, aapl, BRK.A, $GME) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXStockExplanation(request)`

- **OnSuccess**: <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.GetXStockExplanationError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXStockExplanation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StockExplanationResponse, XTwitterStocks.GetXStockExplanationError&gt;</code>, with `result.value` of type <code>[StockExplanationResponse](src/models/stock-explanation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXStockRawMentions(request: XTwitterStocks.GetXStockRawMentionsRequest, options?: RequestOptions): ApiPromise&lt;XRawMentionsResponse, XTwitterStocks.GetXStockRawMentionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns raw tweet rows for a specific ticker within the live raw-data retention window.
**Professional account required.** Free and Hobby accounts cannot use this endpoint.

**Use this endpoint when you need:**
- tweet-level snippets
- original timestamps
- engagement counters on the raw rows

**Notes:**
- Use `from` and `to` for explicit UTC date windows
- Results are ordered newest first and support deterministic `offset` + `limit` pagination
- empty result sets return `200` with `results=[]`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXStockRawMentions({ ticker: "TSLA", limit: 50, offset: 0 });
  // TODO: Handle 'response' of type XRawMentionsResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXStockRawMentionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks
  .getXStockRawMentions({ ticker: "TSLA", limit: 50, offset: 0 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XRawMentionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, $AAPL, BRK.A) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of raw tweet rows to return<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of raw mention rows to skip for offset-based pagination.<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXStockRawMentions(request)`

- **OnSuccess**: <code>[XRawMentionsResponse](src/models/xraw-mentions-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.GetXStockRawMentionsError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXStockRawMentions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XRawMentionsResponse, XTwitterStocks.GetXStockRawMentionsError&gt;</code>, with `result.value` of type <code>[XRawMentionsResponse](src/models/xraw-mentions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXStockSentiment(request: XTwitterStocks.GetXStockSentimentRequest, options?: RequestOptions): ApiPromise&lt;XStockDetailResponse, XTwitterStocks.GetXStockSentimentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the X/Twitter report for one stock ticker.

**Includes:**
- `buzz_score`: normalized X/Twitter activity score for the selected period
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_tweets`, `total_upvotes`: volume and engagement signals
- `daily_trend`: daily X/Twitter activity and sentiment values
- `top_tweets`: representative high-engagement tweets from the selected period

Returns `200` with `found: false` when the ticker is supported but this service
has no qualifying data in the requested window. Returns `404` only when the
ticker is unsupported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXStockSentiment({ ticker: "TSLA" });
  // TODO: Handle 'response' of type XStockDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXStockSentimentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.getXStockSentiment({ ticker: "TSLA" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XStockDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ticker</code> | <code>string</code> | Stock ticker symbol (e.g., TSLA, $AAPL, BRK.A) |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXStockSentiment(request)`

- **OnSuccess**: <code>[XStockDetailResponse](src/models/xstock-detail-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.GetXStockSentimentError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXStockSentiment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XStockDetailResponse, XTwitterStocks.GetXStockSentimentError&gt;</code>, with `result.value` of type <code>[XStockDetailResponse](src/models/xstock-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXTrendingCountries(request?: XTwitterStocks.GetXTrendingCountriesRequest, options?: RequestOptions): ApiPromise&lt;XTrendingCountry[], XTwitterStocks.GetXTrendingCountriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the countries with the strongest aggregated X/Twitter stock discussion in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `total_upvotes`: volume and engagement signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the country result
- `trend_history`: independent daily country buzz scores, oldest to newest; length is max(requested days, 7); the live final value describes today so far and can differ from period `buzz_score`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXTrendingCountries({ limit: 10, offset: 0 });
  // TODO: Handle 'response' of type XTrendingCountry[]
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXTrendingCountriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.getXTrendingCountries({ limit: 10, offset: 0 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XTrendingCountry[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXTrendingCountries(request)`

- **OnSuccess**: <code>[XTrendingCountry](src/models/xtrending-country.ts)[]</code>
- **OnError**: throws <code>[XTwitterStocks.GetXTrendingCountriesError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXTrendingCountries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XTrendingCountry[], XTwitterStocks.GetXTrendingCountriesError&gt;</code>, with `result.value` of type <code>[XTrendingCountry](src/models/xtrending-country.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXTrendingSectors(request?: XTwitterStocks.GetXTrendingSectorsRequest, options?: RequestOptions): ApiPromise&lt;XTrendingSector[], XTwitterStocks.GetXTrendingSectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the sectors with the strongest aggregated X/Twitter stock discussion in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `mentions`, `unique_tickers`, `total_upvotes`: volume and engagement signals
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `top_tickers`: up to 5 tickers driving the sector result
- `trend_history`: independent daily sector buzz scores, oldest to newest; length is max(requested days, 7); the live final value describes today so far and can differ from period `buzz_score`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXTrendingSectors({ limit: 10, offset: 0 });
  // TODO: Handle 'response' of type XTrendingSector[]
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXTrendingSectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.getXTrendingSectors({ limit: 10, offset: 0 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XTrendingSector[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum number of results<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXTrendingSectors(request)`

- **OnSuccess**: <code>[XTrendingSector](src/models/xtrending-sector.ts)[]</code>
- **OnError**: throws <code>[XTwitterStocks.GetXTrendingSectorsError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXTrendingSectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XTrendingSector[], XTwitterStocks.GetXTrendingSectorsError&gt;</code>, with `result.value` of type <code>[XTrendingSector](src/models/xtrending-sector.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getXTrendingStocks(request?: XTwitterStocks.GetXTrendingStocksRequest, options?: RequestOptions): ApiPromise&lt;XTrendingStock[], XTwitterStocks.GetXTrendingStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stocks with the strongest X/Twitter discussion activity in the selected period, ranked by `buzz_score`.

**Includes:**
- `buzz_score`: normalized 0-100 activity score used for ranking
- `trend`: activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today)
- `sentiment_score`, `bullish_pct`, `bearish_pct`: directional sentiment signals
- `mentions`, `unique_tweets`, `total_upvotes`: volume and engagement signals
- `trend_history`: independent UTC-day buzz scores, oldest to newest; minimum 7 values; the live final value describes today so far and can differ from the selected-period `buzz_score`; missing days are `0.0`

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.getXTrendingStocks({ limit: 20, offset: 0, type: Type.Stock });
  // TODO: Handle 'response' of type XTrendingStock[]
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.GetXTrendingStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks
  .getXTrendingStocks({ limit: 20, offset: 0, type: Type.Stock })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XTrendingStock[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>[From](src/models/unions/from.ts)</code> | Start date in YYYY-MM-DD. Inclusive UTC date. |
| <code>to?</code> | <code>[To](src/models/unions/to.ts)</code> | End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. |
| <code>limit?</code> | <code>number</code> | Maximum stocks to return<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Number of items to skip for pagination<br>**Default**: 0 |
| <code>type?</code> | <code>[TypeGetXTrendingStocks](src/models/unions/type-get-xtrending-stocks.ts)</code> | Filter by asset type. Omit or use 'all' for all assets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.getXTrendingStocks(request)`

- **OnSuccess**: <code>[XTrendingStock](src/models/xtrending-stock.ts)[]</code>
- **OnError**: throws <code>[XTwitterStocks.GetXTrendingStocksError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.getXTrendingStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XTrendingStock[], XTwitterStocks.GetXTrendingStocksError&gt;</code>, with `result.value` of type <code>[XTrendingStock](src/models/xtrending-stock.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchXStocks(request: XTwitterStocks.SearchXStocksRequest, options?: RequestOptions): ApiPromise&lt;XSearchResponse, XTwitterStocks.SearchXStocksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search stocks by ticker, company name or alias in the X/Twitter universe. Results prioritize exact ticker matches first, then prefixes, then name/alias matches and include a compact `summary` block for the last 7 UTC calendar days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.xTwitterStocks.searchXStocks({ q: "tesla", limit: 20 });
  // TODO: Handle 'response' of type XSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type XTwitterStocks.SearchXStocksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.xTwitterStocks.searchXStocks({ q: "tesla", limit: 20 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type XSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query (minimum 2 non-$ characters after trimming) |
| <code>limit?</code> | <code>number</code> | Maximum number of results to return<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.xTwitterStocks.searchXStocks(request)`

- **OnSuccess**: <code>[XSearchResponse](src/models/xsearch-response.ts)</code>
- **OnError**: throws <code>[XTwitterStocks.SearchXStocksError](src/resources/xtwitter-stocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.xTwitterStocks.searchXStocks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;XSearchResponse, XTwitterStocks.SearchXStocksError&gt;</code>, with `result.value` of type <code>[XSearchResponse](src/models/xsearch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdanosMarketSentimentApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

