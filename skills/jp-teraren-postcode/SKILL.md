# Japan Postcode Lookup (postcode.teraren.com)

Turn a Japanese 7-digit postcode into prefecture, city and area names in kanji, kana and romaji.

- **Category:** places
- **Website:** https://postcode.teraren.com/
- **API:** https://postcode.teraren.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Address for a postcode

`places.jp_teraren_postcode_japan.get` · `GET /postcodes/{postcode}.json` · passed 3/3 live tests, ~588 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"1000001"` |

Example:

```json
{
  "action": "places.jp_teraren_postcode_japan.get",
  "inputs": {
    "postcode": "1000001"
  }
}
```

## Site map

Crawled 3 page(s) on https://postcode.teraren.com.
Forms found: 4 (4 search).
OpenSearch: https://postcode.teraren.com/opensearch.xml
Publishes llms.txt.

