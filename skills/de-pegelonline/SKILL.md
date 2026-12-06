# PEGELONLINE (German waterway levels)

Find river gauging stations on German federal waterways and their details.

- **Category:** science
- **Website:** https://www.pegelonline.wsv.de/webservice/dokuRestapi
- **API:** https://www.pegelonline.wsv.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Gauging stations on a waterway

`science.de_pegelonline_germany.get` · `GET /webservices/rest-api/v2/stations.json` · passed 3/3 live tests, ~407 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `waters` | yes | string | `"RHEIN"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "science.de_pegelonline_germany.get",
  "inputs": {
    "waters": "RHEIN",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.pegelonline.wsv.de.

