# Buenos Aires Address Normaliser (USIG)

Clean up and standardise a Buenos Aires street address and get its street codes and coordinates.

- **Category:** places
- **Website:** https://usig.buenosaires.gob.ar/apis/
- **API:** https://servicios.usig.buenosaires.gob.ar
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Normalise an address

`places.ar_buenos_aires_usig_argentina.get` · `GET /normalizar/` · passed 3/3 live tests, ~532 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `direccion` | yes | string | `"callao 520"` |
| `maxOptions` | yes | integer | `3` |

Example:

```json
{
  "action": "places.ar_buenos_aires_usig_argentina.get",
  "inputs": {
    "direccion": "callao 520",
    "maxOptions": 3
  }
}
```

## Site map

Crawled 0 page(s) on https://usig.buenosaires.gob.ar.

