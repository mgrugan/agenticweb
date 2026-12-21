# Poland Open Data (dane.gov.pl)

Search Poland's national open data catalogue for tax, budget, register and statistics data sets and their files.

- **Category:** government
- **Website:** https://api.dane.gov.pl/doc
- **API:** https://api.dane.gov.pl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search data sets

`government.poland_dane_datasets_catalogue.search` · `GET /1.4/datasets` · passed 3/3 live tests, ~1060 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"podatek"` |
| `per_page` | yes | integer | `3` |

Example:

```json
{
  "action": "government.poland_dane_datasets_catalogue.search",
  "inputs": {
    "q": "podatek",
    "per_page": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.dane.gov.pl.

