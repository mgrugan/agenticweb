# US Harmonized Tariff Schedule

Search the official US import tariff schedule: find the HTS code for a product and the duty rates that apply.

- **Category:** business
- **Website:** https://hts.usitc.gov/
- **API:** https://hts.usitc.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find US tariff codes and duty rates by product keyword

`business.usitc_harmonized_tar_tariff.search` · `GET /reststop/search` · passed 3/3 live tests, ~860 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"copper"` |

Example:

```json
{
  "action": "business.usitc_harmonized_tar_tariff.search",
  "inputs": {
    "keyword": "copper"
  }
}
```

## Site map

Crawled 1 page(s) on https://hts.usitc.gov.

