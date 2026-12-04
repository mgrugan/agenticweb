# Norwegian Address Search (Kartverket)

Official Norwegian address register: search street addresses or list addresses in a postcode, with coordinates.

- **Category:** places
- **Website:** https://ws.geonorge.no/adresser/v1/
- **API:** https://ws.geonorge.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Norwegian addresses

`places.norway_address_searc_geocoding.get` · `GET /adresser/v1/sok` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sok` | yes | string | `"Karl Johans gate 1"` |
| `treffPerSide` | no | integer |  |

Example:

```json
{
  "action": "places.norway_address_searc_geocoding.get",
  "inputs": {
    "sok": "Karl Johans gate 1"
  }
}
```

## Site map

Crawled 1 page(s) on https://ws.geonorge.no.

