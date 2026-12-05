# HexDB Aircraft Lookup

Turn an aircraft's 24-bit transponder code into its registration, type and operator.

- **Category:** travel
- **Website:** https://hexdb.io/
- **API:** https://hexdb.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Aircraft details by ICAO hex code

`travel.intl_hexdb_aircraft_aviation.get` · `GET /api/v1/aircraft/{hex}` · passed 3/3 live tests, ~540 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hex` | yes | string | `"4b1805"` |

Example:

```json
{
  "action": "travel.intl_hexdb_aircraft_aviation.get",
  "inputs": {
    "hex": "4b1805"
  }
}
```

## Site map

Crawled 3 page(s) on https://hexdb.io.
Forms found: 1 (1 search).

