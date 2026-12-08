# bible-api.com

Look up any Bible verse or passage by reference, in public-domain translations.

- **Category:** books
- **Website:** https://bible-api.com
- **API:** https://bible-api.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Text of a Bible verse or passage

`books.bible_verses_verses.get` · `GET /{reference}` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reference` | yes | string | `"john 3:16"` |

Example:

```json
{
  "action": "books.bible_verses_verses.get",
  "inputs": {
    "reference": "john 3:16"
  }
}
```

## Site map

Crawled 3 page(s) on https://bible-api.com.

