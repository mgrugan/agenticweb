# Robinhood Public Market Data

US stock market reference data from Robinhood's public endpoints (not an officially documented API): whether an exchange is open on a given day and its exact hours, company fundamentals such as market value, P/E ratio and 52-week range, earnings dates and results, analyst buy/hold/sell ratings, and 

- **Category:** finance
- **Website:** https://robinhood.com/us/en/stocks/AAPL/
- **API:** https://api.robinhood.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### US exchanges with their codes, time zones and websites

`finance.robinhood_market_dat_calendar.list` · `GET /markets/` · passed 3/3 live tests, ~70 ms

Example:

```json
{
  "action": "finance.robinhood_market_dat_calendar.list",
  "inputs": {}
}
```

### Company fundamentals: market value, P/E ratio, dividend yield, 52-week high a…

`finance.robinhood_market_dat_stocks.get` · `GET /fundamentals/{symbol}/` · passed 3/3 live tests, ~56 ms

Company fundamentals: market value, P/E ratio, dividend yield, 52-week high and low, volume, sector, description

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"AAPL"` |

Example:

```json
{
  "action": "finance.robinhood_market_dat_stocks.get",
  "inputs": {
    "symbol": "AAPL"
  }
}
```

### Find a stock or ETF by name or ticker

`finance.robinhood_market_dat_stocks.search` · `GET /instruments/` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"tesla"` |

Example:

```json
{
  "action": "finance.robinhood_market_dat_stocks.search",
  "inputs": {
    "query": "tesla"
  }
}
```

### A company's quarterly earnings: report dates, estimated and actual earnings p…

`finance.robinhood_market_dat_earnings.list` · `GET /marketdata/earnings/` · passed 3/3 live tests, ~66 ms

A company's quarterly earnings: report dates, estimated and actual earnings per share

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"AAPL"` |

Example:

```json
{
  "action": "finance.robinhood_market_dat_earnings.list",
  "inputs": {
    "symbol": "AAPL"
  }
}
```

### Today's biggest rising or falling S&P 500 stocks

`finance.robinhood_market_dat_stocks2.get` · `GET /midlands/movers/sp500/` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `direction` | yes | string | `"up"` |

Example:

```json
{
  "action": "finance.robinhood_market_dat_stocks2.get",
  "inputs": {
    "direction": "up"
  }
}
```

### Whether a US exchange is open on a date, with opening and closing times (cove…

`finance.robinhood_market_dat_calendar.get` · `GET /markets/{exchange}/hours/{date}/` · passed 3/3 live tests, ~62 ms

Whether a US exchange is open on a date, with opening and closing times (covers holidays and half days)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `exchange` | yes | string | `"XNYS"` |
| `date` | yes | string | `"2026-12-24"` |

Example:

```json
{
  "action": "finance.robinhood_market_dat_calendar.get",
  "inputs": {
    "exchange": "XNYS",
    "date": "2026-12-24"
  }
}
```

## Site map

Crawled 3 page(s) on https://robinhood.com.
Publishes llms.txt.

