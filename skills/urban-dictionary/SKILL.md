# Urban Dictionary

Look up the slang meaning of a word or phrase - a useful sanity check before using it as a brand name, hashtag or campaign line.

- **Category:** text
- **Website:** https://www.urbandictionary.com/
- **API:** https://api.urbandictionary.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Slang definitions of a word or phrase

`text.urban_dictionary_slang.search` · `GET /v0/define` · passed 3/3 live tests, ~213 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"brand"` |

Example:

```json
{
  "action": "text.urban_dictionary_slang.search",
  "inputs": {
    "term": "brand"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.urbandictionary.com.
Forms found: 20 (2 search).
OpenSearch: https://static.urbandictionary.com/osd.f62441e8c01a.xml

