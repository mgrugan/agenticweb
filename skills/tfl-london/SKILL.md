# Transport for London

Live status of London's Tube, Overground, Elizabeth line, DLR and trams: delays, closures and planned works.

- **Category:** travel
- **Website:** https://api.tfl.gov.uk
- **API:** https://api.tfl.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Live line status by transport mode

`travel.tfl_london_status.get` · `GET /Line/Mode/{modes}/Status` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `modes` | yes | string | `"tube"` |

Example:

```json
{
  "action": "travel.tfl_london_status.get",
  "inputs": {
    "modes": "tube"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.tfl.gov.uk.

