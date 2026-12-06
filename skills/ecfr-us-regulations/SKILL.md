# eCFR US Code of Federal Regulations

Search the up-to-date text of US federal regulations (for example Title 12 Banks and Banking or Title 17 Securities) and see which titles changed recently.

- **Category:** finance
- **Website:** https://www.ecfr.gov/developers/documentation/api/v1
- **API:** https://www.ecfr.gov
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All 50 CFR titles with the date each was last amended

`finance.ecfr_us_regulations_regulation.get` · `GET /api/versioner/v1/titles.json` · passed 3/3 live tests, ~50 ms

Example:

```json
{
  "action": "finance.ecfr_us_regulations_regulation.get",
  "inputs": {}
}
```

### Federal agencies and the CFR chapters each one is responsible for

`finance.ecfr_us_regulations_agencies.get` · `GET /api/admin/v1/agencies.json` · passed 3/3 live tests, ~51 ms

Example:

```json
{
  "action": "finance.ecfr_us_regulations_agencies.get",
  "inputs": {}
}
```

### Search the Code of Federal Regulations by keyword

`finance.ecfr_us_regulations_regulation.search` · `GET /api/search/v1/results` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"anti-money laundering"` |
| `per_page` | no | integer | `3` |

Example:

```json
{
  "action": "finance.ecfr_us_regulations_regulation.search",
  "inputs": {
    "query": "anti-money laundering",
    "per_page": 3
  }
}
```

### Count how many regulation sections match a search

`finance.ecfr_us_regulations_regulation2.search` · `GET /api/search/v1/count` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"beneficial ownership"` |

Example:

```json
{
  "action": "finance.ecfr_us_regulations_regulation2.search",
  "inputs": {
    "query": "beneficial ownership"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.ecfr.gov.

