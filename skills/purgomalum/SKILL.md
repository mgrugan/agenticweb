# PurgoMalum Profanity Filter

Check a piece of text for profanity and get back a cleaned version with offensive words masked.

- **Category:** text
- **Website:** https://www.purgomalum.com/
- **API:** https://www.purgomalum.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Mask any profanity in a text

`text.purgomalum_moderation.search` · `GET /service/json` · passed 3/3 live tests, ~6730 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | yes | string | `"this is some test input"` |
| `fill_char` | no | string |  |

Example:

```json
{
  "action": "text.purgomalum_moderation.search",
  "inputs": {
    "text": "this is some test input"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.purgomalum.com.

