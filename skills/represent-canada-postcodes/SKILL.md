# Represent Canada Postal Codes and Boundaries

Turn a Canadian postal code or a map point into its city, province, coordinates and the electoral and census boundaries it falls in.

- **Category:** places
- **Website:** https://represent.opennorth.ca/api/
- **API:** https://represent.opennorth.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Canadian postal code

`places.represent_canada_pos_postcode.get` · `GET /postcodes/{postcode}/` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"K1A0B1"` |

Example:

```json
{
  "action": "places.represent_canada_pos_postcode.get",
  "inputs": {
    "postcode": "K1A0B1"
  }
}
```

### Find the boundaries that contain a point

`places.represent_canada_pos_boundaries.list` · `GET /boundaries/` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `contains` | yes | string | `"45.524,-73.596"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "places.represent_canada_pos_boundaries.list",
  "inputs": {
    "contains": "45.524,-73.596",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://represent.opennorth.ca.
Forms found: 1 (0 search).

