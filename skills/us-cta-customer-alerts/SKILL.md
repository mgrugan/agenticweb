# CTA Customer Alerts (Chicago transit)

Get the status of every Chicago 'L' and bus route and current service alerts for a route.

- **Category:** travel
- **Website:** https://www.transitchicago.com/developers/alerts/
- **API:** https://www.transitchicago.com
- **robots.txt:** 18 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Status of all routes

`travel.us_cta_customer_aler_transit.get` · `GET /api/1.0/routes.aspx` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputType` | yes | string | `"JSON"` |

Example:

```json
{
  "action": "travel.us_cta_customer_aler_transit.get",
  "inputs": {
    "outputType": "JSON"
  }
}
```

### Service alerts for a route

`travel.us_cta_customer_aler_transit2.get` · `GET /api/1.0/alerts.aspx` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outputType` | yes | string | `"JSON"` |
| `routeid` | yes | string | `"Red"` |

Example:

```json
{
  "action": "travel.us_cta_customer_aler_transit2.get",
  "inputs": {
    "outputType": "JSON",
    "routeid": "Red"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.transitchicago.com.
Forms found: 3 (0 search).

