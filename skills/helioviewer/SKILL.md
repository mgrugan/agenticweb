# Helioviewer (images of the Sun)

Find the image of the Sun taken closest to any date and time by NASA and ESA solar observatories, for lessons on sunspots, flares and the solar cycle.

- **Category:** science
- **Website:** https://api.helioviewer.org/docs/v2/
- **API:** https://api.helioviewer.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find the Sun image closest to a date and time

`science.helioviewer_sun.get` · `GET /v2/getClosestImage/` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2024-05-10T12:00:00Z"` |
| `sourceId` | yes | integer | `14` |

Example:

```json
{
  "action": "science.helioviewer_sun.get",
  "inputs": {
    "date": "2024-05-10T12:00:00Z",
    "sourceId": 14
  }
}
```

## Site map

Crawled 3 page(s) on https://api.helioviewer.org.
Forms found: 3 (3 search).

