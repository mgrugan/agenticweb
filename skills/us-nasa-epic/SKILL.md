# NASA EPIC (daily images of the whole Earth)

Get the daily natural-colour images of the sunlit side of Earth taken by NASA's EPIC camera a million miles away, with time and Sun and Moon positions.

- **Category:** science
- **Website:** https://epic.gsfc.nasa.gov/about/api
- **API:** https://epic.gsfc.nasa.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most recent day's images of Earth

`science.us_nasa_epic_earth.get` · `GET /api/natural` · passed 3/3 live tests, ~327 ms

Example:

```json
{
  "action": "science.us_nasa_epic_earth.get",
  "inputs": {}
}
```

### Images of Earth taken on a date

`science.us_nasa_epic_earth2.get` · `GET /api/natural/date/{date}` · passed 3/3 live tests, ~450 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2024-04-08"` |

Example:

```json
{
  "action": "science.us_nasa_epic_earth2.get",
  "inputs": {
    "date": "2024-04-08"
  }
}
```

## Site map

Crawled 3 page(s) on https://epic.gsfc.nasa.gov.

