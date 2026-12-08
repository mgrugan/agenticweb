# Sonapi (Estonian dictionary)

Look up an Estonian word and get its forms, meanings, part of speech and examples.

- **Category:** text
- **Website:** https://sonapi.ee
- **API:** https://api.sonapi.ee
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up an Estonian word

`text.ee_sonapi_dictionary.get` · `GET /v2/{word}` · passed 3/3 live tests, ~404 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `word` | yes | string | `"kool"` |

Example:

```json
{
  "action": "text.ee_sonapi_dictionary.get",
  "inputs": {
    "word": "kool"
  }
}
```

## Site map

Crawled 1 page(s) on https://sonapi.ee.

