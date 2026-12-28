# Find that Postcode (UK)

Turn a UK postcode into every official area code it sits in (ward, local authority, constituency, LSOA, NHS area) and look up any ONS area code by its GSS code.

- **Category:** places
- **Website:** https://findthatpostcode.uk/
- **API:** https://findthatpostcode.uk
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all statistical and administrative areas for a UK postcode

`places.findthatpostcode_postcode.get` · `GET /postcodes/{postcode}.json` · passed 3/3 live tests, ~1049 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A1AA"` |

Example:

```json
{
  "action": "places.findthatpostcode_postcode.get",
  "inputs": {
    "postcode": "SW1A1AA"
  }
}
```

### Look up a UK area by its ONS GSS code

`places.findthatpostcode_areas.get` · `GET /areas/{code}.json` · passed 3/3 live tests, ~1363 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"E09000033"` |

Example:

```json
{
  "action": "places.findthatpostcode_areas.get",
  "inputs": {
    "code": "E09000033"
  }
}
```

## Site map

Crawled 3 page(s) on https://findthatpostcode.uk.
Forms found: 2 (2 search).

