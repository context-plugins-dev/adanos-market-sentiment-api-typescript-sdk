import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { FinanceSentiment } from "./resources/finance-sentiment.js";
import { HealthCheck } from "./resources/health-check.js";
import { NewsStocks } from "./resources/news-stocks.js";
import { PolymarketStocks } from "./resources/polymarket-stocks.js";
import { RedditCrypto } from "./resources/reddit-crypto.js";
import { RedditStocks } from "./resources/reddit-stocks.js";
import { XTwitterStocks } from "./resources/xtwitter-stocks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Scores the sentiment of financial text you send, such as a headline or a sentence about a
 * company. Uses Adanos News Sentiment 5.5. Professional plan.
 */
export class AdanosMarketSentimentApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #financeSentiment?: FinanceSentiment;
  #healthCheck?: HealthCheck;
  #newsStocks?: NewsStocks;
  #polymarketStocks?: PolymarketStocks;
  #redditCrypto?: RedditCrypto;
  #redditStocks?: RedditStocks;
  #xTwitterStocks?: XTwitterStocks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ADANOS_MARKET_SENTIMENT_API_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AdanosMarketSentimentApiClient/1.50.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.50.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Scores the sentiment of financial text you send, such as a headline or a sentence about a
   * company. Uses Adanos News Sentiment 5.5. Professional plan.
   */
  get financeSentiment(): FinanceSentiment {
    return (this.#financeSentiment ??= new FinanceSentiment(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Public status endpoints. No API key needed. Each one reports whether its platform is collecting
   * data and when it last did.
   */
  get healthCheck(): HealthCheck {
    return (this.#healthCheck ??= new HealthCheck(this.#rawClient, this.#servers));
  }

  /**
   * Editorial/news sentiment with source breadth. Use `source` on supported endpoints to isolate a
   * publisher or canonical source id.
   */
  get newsStocks(): NewsStocks {
    return (this.#newsStocks ??= new NewsStocks(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Stock-related prediction markets on Polymarket. Signals come from trades, prices, liquidity and
   * order books. Activity is counted in trades and markets (`trade_count`, `market_count`).
   */
  get polymarketStocks(): PolymarketStocks {
    return (this.#polymarketStocks ??= new PolymarketStocks(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Token discussion from posts and comments in crypto subreddits. It mirrors Reddit Stocks, with
   * `/token/{symbol}` in place of `/stock/{ticker}` and without the sector, country and AI
   * explanation endpoints.
   */
  get redditCrypto(): RedditCrypto {
    return (this.#redditCrypto ??= new RedditCrypto(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Stock discussion from posts and comments in investing subreddits. A reply without a ticker
   * inherits the ticker of its thread. Start with `/trending`, then open `/stock/{ticker}` or track
   * a watchlist with `/compare`.
   */
  get redditStocks(): RedditStocks {
    return (this.#redditStocks ??= new RedditStocks(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Stock discussion on X/Twitter, collected from cashtag tweets and their replies. Likes are
   * reported as `total_upvotes`.
   */
  get xTwitterStocks(): XTwitterStocks {
    return (this.#xTwitterStocks ??= new XTwitterStocks(this.#rawClient, this.#servers, this.#auth));
  }
}
