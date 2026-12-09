# Jisho Japanese Dictionary

Look up Japanese words from English or Japanese: readings, meanings, how common the word is and its JLPT level.

- **Category:** text
- **Website:** https://jisho.org/
- **API:** https://jisho.org
- **robots.txt:** 1 rules apply, crawl delay 40s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Japanese words by English or Japanese text

`text.jisho_japanese_dicti_japanese.search` · `GET /api/v1/search/words` · passed 3/3 live tests, ~542 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"school"` |

Example:

```json
{
  "action": "text.jisho_japanese_dicti_japanese.search",
  "inputs": {
    "keyword": "school"
  }
}
```

## Site map

Crawled 3 page(s) on https://jisho.org.
Forms found: 6 (3 search).
OpenSearch: https://jisho.org/opensearch.xml

