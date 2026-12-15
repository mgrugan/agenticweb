# South African Reserve Bank

Headline South African figures from the Reserve Bank: the policy (repo) rate, money market rates, inflation and rand exchange rates.

- **Category:** finance
- **Website:** https://www.resbank.co.za/en/home/what-we-do/statistics/key-statistics
- **API:** https://custom.resbank.co.za
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Headline rates: inflation, policy rate, prime rate and rand exchange rates

`finance.sarb_south_africa_rates.list` · `GET /SarbWebApi/WebIndicators/HomePageRates` · passed 3/3 live tests, ~1014 ms

Example:

```json
{
  "action": "finance.sarb_south_africa_rates.list",
  "inputs": {}
}
```

### Current money market, capital market and exchange rates

`finance.sarb_south_africa_rates2.list` · `GET /SarbWebApi/WebIndicators/CurrentMarketRates` · passed 3/3 live tests, ~854 ms

Example:

```json
{
  "action": "finance.sarb_south_africa_rates2.list",
  "inputs": {}
}
```

### Latest daily rand exchange rates

`finance.sarb_south_africa_fx.get` · `GET /SarbWebApi/WebIndicators/HistoricalExchangeRatesDaily` · passed 3/3 live tests, ~903 ms

Example:

```json
{
  "action": "finance.sarb_south_africa_fx.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.resbank.co.za.

