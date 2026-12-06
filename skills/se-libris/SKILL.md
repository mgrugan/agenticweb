# LIBRIS (Swedish national library catalogue)

Search the joint catalogue of Swedish research and public libraries for books and other media.

- **Category:** education
- **Website:** https://libris.kb.se/help/xsearch_eng.jsp
- **API:** https://libris.kb.se
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the Swedish library catalogue

`education.se_libris_library.search` · `GET /xsearch` · passed 3/3 live tests, ~214 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"strindberg"` |
| `format` | yes | string | `"json"` |
| `n` | yes | integer | `5` |
| `start` | no | integer |  |

Example:

```json
{
  "action": "education.se_libris_library.search",
  "inputs": {
    "query": "strindberg",
    "format": "json",
    "n": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://libris.kb.se.

