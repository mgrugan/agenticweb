# Ziptastic ZIP Lookup

City, county and state for a US ZIP code.

- **Category:** places
- **Website:** https://www.getziptastic.com/
- **API:** https://zip.getziptastic.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### City, county and state for a ZIP code

`places.ziptastic_us_zip_zip.get` · `GET /v2/US/{zip}` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `zip` | yes | string | `"48867"` |

Example:

```json
{
  "action": "places.ziptastic_us_zip_zip.get",
  "inputs": {
    "zip": "48867"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.getziptastic.com.
Forms found: 1 (0 search).
Publishes llms.txt.

