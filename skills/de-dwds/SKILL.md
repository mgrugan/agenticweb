# DWDS (Digital Dictionary of the German Language)

Check German words in the DWDS dictionary: part of speech and dictionary link, and how common a word is.

- **Category:** text
- **Website:** https://www.dwds.de/d/api
- **API:** https://www.dwds.de
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Part of speech and dictionary entry link for a German word

`text.de_dwds_dictionary.search` · `GET /api/wb/snippet` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Haus"` |

Example:

```json
{
  "action": "text.de_dwds_dictionary.search",
  "inputs": {
    "q": "Haus"
  }
}
```

### How common a German word is (scale 0 to 6)

`text.de_dwds_frequency.search` · `GET /api/frequency/` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Haus"` |

Example:

```json
{
  "action": "text.de_dwds_frequency.search",
  "inputs": {
    "q": "Haus"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.dwds.de.
Forms found: 1 (1 search).
OpenSearch: https://www.dwds.de/search.xml

