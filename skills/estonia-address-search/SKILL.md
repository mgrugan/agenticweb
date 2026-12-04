# Estonian Address Search (In-ADS)

The Estonian Land Board's official address lookup: find and normalise an Estonian address.

- **Category:** places
- **Website:** https://inaadress.maaamet.ee/inaadress/juhend/
- **API:** https://inaadress.maaamet.ee
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Estonian addresses

`places.estonia_address_sear_address.get` · `GET /inaadress/gazetteer` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `address` | yes | string | `"Tartu mnt 85"` |
| `results` | no | integer |  |

Example:

```json
{
  "action": "places.estonia_address_sear_address.get",
  "inputs": {
    "address": "Tartu mnt 85"
  }
}
```

## Site map

Crawled 1 page(s) on https://inaadress.maaamet.ee.

