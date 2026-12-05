# CDC Content Services

List the health topics the CDC publishes syndicated content about.

- **Category:** health
- **Website:** https://tools.cdc.gov/api/docs/info.aspx
- **API:** https://tools.cdc.gov
- **robots.txt:** 32 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List CDC content topics

`health.us_cdc_content_topic_health.list` · `GET /api/v2/resources/topics` · passed 3/3 live tests, ~1340 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `max` | yes | integer | `5` |

Example:

```json
{
  "action": "health.us_cdc_content_topic_health.list",
  "inputs": {
    "max": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://tools.cdc.gov.

