# USDA Plant Hardiness Zone by ZIP

Get the USDA plant hardiness zone, winter low temperature range and coordinates for a US ZIP code.

- **Category:** places
- **Website:** https://phzmapi.org/
- **API:** https://phzmapi.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Hardiness zone for a ZIP code

`places.us_plant_hardiness_z_zip.get` · `GET /{zip}.json` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `zip` | yes | string | `"90210"` |

Example:

```json
{
  "action": "places.us_plant_hardiness_z_zip.get",
  "inputs": {
    "zip": "90210"
  }
}
```

## Site map

Crawled 3 page(s) on https://phzmapi.org.
Forms found: 1 (0 search).

