# Zippopotam

Turn a postal code into a place name and coordinates, for 60 countries.

- **Category:** places
- **Website:** https://www.zippopotam.us
- **API:** https://api.zippopotam.us
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a postal code

`places.zippopotam_postcode.get` · `GET /{country}/{postcode}` · passed 3/3 live tests, ~46 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"us"` |
| `postcode` | yes | string | `"90210"` |

Example:

```json
{
  "action": "places.zippopotam_postcode.get",
  "inputs": {
    "country": "us",
    "postcode": "90210"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.zippopotam.us.
Publishes llms.txt.

