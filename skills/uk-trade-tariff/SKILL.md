# UK Trade Tariff

The UK government's customs tariff: find the commodity code for a product, see its import duty, VAT and restrictions, and get HMRC's monthly exchange rates for customs.

- **Category:** business
- **Website:** https://api.trade-tariff.service.gov.uk/
- **API:** https://www.trade-tariff.service.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### The 21 sections of the tariff and the chapters each covers

`business.uk_trade_tariff_tariff.list` · `GET /api/v2/sections` · passed 3/3 live tests, ~186 ms

Example:

```json
{
  "action": "business.uk_trade_tariff_tariff.list",
  "inputs": {}
}
```

### Find commodity codes that match a product description

`business.uk_trade_tariff_tariff.search` · `GET /api/v2/search` · passed 3/3 live tests, ~542 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"gold"` |

Example:

```json
{
  "action": "business.uk_trade_tariff_tariff.search",
  "inputs": {
    "q": "gold"
  }
}
```

### Duties, VAT and import controls for a 10-digit commodity code

`business.uk_trade_tariff_tariff.get` · `GET /api/v2/commodities/{code}` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"0101210000"` |

Example:

```json
{
  "action": "business.uk_trade_tariff_tariff.get",
  "inputs": {
    "code": "0101210000"
  }
}
```

### A 4-digit tariff heading and the commodities under it

`business.uk_trade_tariff_tariff2.get` · `GET /api/v2/headings/{code}` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"7108"` |

Example:

```json
{
  "action": "business.uk_trade_tariff_tariff2.get",
  "inputs": {
    "code": "7108"
  }
}
```

## Site map

Crawled 0 page(s) on https://api.trade-tariff.service.gov.uk.

## Not used

- `/api/v2/exchange_rates/period_lists/{year}`: input name "filter[type]" is not a plain identifier

