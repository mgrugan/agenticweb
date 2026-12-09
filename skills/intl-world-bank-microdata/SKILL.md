# World Bank Microdata Library

Search the World Bank's catalogue of household and enterprise surveys by keyword.

- **Category:** data
- **Website:** https://microdata.worldbank.org/api-documentation/catalog/index.html
- **API:** https://microdata.worldbank.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search survey catalogue

`data.intl_world_bank_micr_surveys.get` · `GET /index.php/api/catalog/search` · passed 3/3 live tests, ~363 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sk` | yes | string | `"labor"` |
| `ps` | yes | integer | `3` |

Example:

```json
{
  "action": "data.intl_world_bank_micr_surveys.get",
  "inputs": {
    "sk": "labor",
    "ps": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://microdata.worldbank.org.

