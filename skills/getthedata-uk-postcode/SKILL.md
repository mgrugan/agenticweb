# GetTheData UK Postcode Lookup

Check that a UK postcode exists and get its coordinates, country and whether it is still in use.

- **Category:** places
- **Website:** https://www.getthedata.com/open-postcode-geo-api
- **API:** https://api.getthedata.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Validate a UK postcode and get its location

`places.getthedata_postcode_postcode.get` · `GET /postcode/{postcode}` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A1AA"` |

Example:

```json
{
  "action": "places.getthedata_postcode_postcode.get",
  "inputs": {
    "postcode": "SW1A1AA"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.getthedata.com.

