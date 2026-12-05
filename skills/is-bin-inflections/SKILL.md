# BIN (Icelandic inflections)

Get the full inflection tables of Icelandic words from the Database of Icelandic Morphology.

- **Category:** text
- **Website:** https://bin.arnastofnun.is/api/
- **API:** https://bin.arnastofnun.is
- **robots.txt:** 1 rules apply, crawl delay 60s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Inflection of an Icelandic word

`text.is_bin_inflections_inflection.get` · `GET /api/ord/{word}` · passed 3/3 live tests, ~376 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `word` | yes | string | `"hestur"` |

Example:

```json
{
  "action": "text.is_bin_inflections_inflection.get",
  "inputs": {
    "word": "hestur"
  }
}
```

## Site map

Crawled 1 page(s) on https://bin.arnastofnun.is.

