# CartoCiudad Geocoder (Spain)

Find Spanish addresses and places with postcode, municipality and province from the national mapping agency.

- **Category:** places
- **Website:** https://www.cartociudad.es/web/portal/servicios-web/geocoder
- **API:** https://www.cartociudad.es
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Address candidates for a search text

`places.es_cartociudad_geoco_spain.search` · `GET /geocoder/api/geocoder/candidates` · passed 3/3 live tests, ~1058 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"calle alcala 50 madrid"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "places.es_cartociudad_geoco_spain.search",
  "inputs": {
    "q": "calle alcala 50 madrid",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.cartociudad.es.

