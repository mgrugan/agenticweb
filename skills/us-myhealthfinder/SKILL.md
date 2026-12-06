# MyHealthfinder (US Department of Health)

Find plain-language health topics and prevention advice published by the US Department of Health and Human Services.

- **Category:** health
- **Website:** https://odphp.health.gov/our-work/national-health-initiatives/health-literacy/consumer-health-content/free-web-content/apis-developers
- **API:** https://odphp.health.gov
- **robots.txt:** 71 rules apply, crawl delay 2s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all health topics

`health.us_myhealthfinder_health.get` · `GET /myhealthfinder/api/v4/itemlist.json` · passed 3/3 live tests, ~549 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Type` | yes | string | `"topic"` |

Example:

```json
{
  "action": "health.us_myhealthfinder_health.get",
  "inputs": {
    "Type": "topic"
  }
}
```

### Search health topics by keyword

`health.us_myhealthfinder_health.search` · `GET /myhealthfinder/api/v4/topicsearch.json` · passed 3/3 live tests, ~723 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"diabetes"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "health.us_myhealthfinder_health.search",
  "inputs": {
    "keyword": "diabetes"
  }
}
```

## Site map

Crawled 3 page(s) on https://odphp.health.gov.
Forms found: 3 (3 search).

