# Quran.com

List the chapters of the Quran with their names and meanings, and look up individual verses.

- **Category:** text
- **Website:** https://api-docs.quran.com/
- **API:** https://api.quran.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all chapters with names, meanings and verse counts

`text.quran_quran.list` · `GET /api/v4/chapters` · passed 3/3 live tests, ~18 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `language` | no | string |  |

Example:

```json
{
  "action": "text.quran_quran.list",
  "inputs": {}
}
```

### Get the name, meaning and verse count of one chapter

`text.quran_quran.get` · `GET /api/v4/chapters/{chapterId}` · passed 3/3 live tests, ~19 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `chapterId` | yes | integer | `1` |

Example:

```json
{
  "action": "text.quran_quran.get",
  "inputs": {
    "chapterId": 1
  }
}
```

### Get one verse by chapter and verse number

`text.quran_quran2.get` · `GET /api/v4/verses/by_key/{verseKey}` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `verseKey` | yes | string | `"2:255"` |

Example:

```json
{
  "action": "text.quran_quran2.get",
  "inputs": {
    "verseKey": "2:255"
  }
}
```

## Site map

Crawled 3 page(s) on https://api-docs.quran.com.
OpenSearch: https://api-docs.quran.com/opensearch.xml
Publishes llms.txt.

