# Timezone Lookup by Coordinates

Get the time zone name and UTC offset for any latitude/longitude.

- **Category:** places
- **Website:** https://timezone.bertold.org/
- **API:** https://timezone.bertold.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Time zone at a point

`places.us_timezone_lookup_timezone.get` · `GET /timezone` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `40.7` |
| `lon` | yes | number | `-74` |

Example:

```json
{
  "action": "places.us_timezone_lookup_timezone.get",
  "inputs": {
    "lat": 40.7,
    "lon": -74
  }
}
```

## Site map

Crawled 1 page(s) on https://timezone.bertold.org.

