# CDC Environmental Public Health Tracking

Browse CDC's tracking network of environmental health topics (air quality, asthma, heat, lead, drinking water) and the indicators measured under each.

- **Category:** health
- **Website:** https://ephtracking.cdc.gov/apihelp
- **API:** https://ephtracking.cdc.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List indicators under a topic area

`health.us_cdc_environmental_environment.get` · `GET /apigateway/api/v1/indicators/{contentAreaId}` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `contentAreaId` | yes | integer | `1` |

Example:

```json
{
  "action": "health.us_cdc_environmental_environment.get",
  "inputs": {
    "contentAreaId": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://ephtracking.cdc.gov.

## Not used

- `/apigateway/api/v1/contentareas/json`: failed live test: unstable response shape

