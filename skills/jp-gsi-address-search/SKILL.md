# GSI Japan Address Search

Turn a Japanese address or place name into coordinates using the Geospatial Information Authority of Japan.

- **Category:** places
- **Website:** https://maps.gsi.go.jp/development/api.html
- **API:** https://msearch.gsi.go.jp
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Geocode a Japanese address

`places.jp_gsi_address_searc_japan.search` · `GET /address-search/AddressSearch` · passed 3/3 live tests, ~748 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"東京都千代田区永田町1-7-1"` |

Example:

```json
{
  "action": "places.jp_gsi_address_searc_japan.search",
  "inputs": {
    "q": "東京都千代田区永田町1-7-1"
  }
}
```

## Site map

Crawled 1 page(s) on https://maps.gsi.go.jp.

