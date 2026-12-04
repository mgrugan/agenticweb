# Website Carbon Calculator

Estimate the carbon emissions of a web page from its size, with a simple A+ to F rating - useful for sustainability sections in site audits.

- **Category:** web
- **Website:** https://api.websitecarbon.com/
- **API:** https://api.websitecarbon.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Estimated CO2 per page view for a page of a given size

`web.website_carbon_sustainability.get` · `GET /data` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `bytes` | yes | integer | `1000000` |
| `green` | yes | integer | `1` |

Example:

```json
{
  "action": "web.website_carbon_sustainability.get",
  "inputs": {
    "bytes": 1000000,
    "green": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://api.websitecarbon.com.

