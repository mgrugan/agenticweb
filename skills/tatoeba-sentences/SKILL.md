# Tatoeba Example Sentences

Search millions of human-written example sentences with their translations into other languages - useful for checking how a phrase is really said when localising copy.

- **Category:** text
- **Website:** https://api.tatoeba.org/
- **API:** https://api.tatoeba.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Example sentences containing a phrase, with human translations

`text.tatoeba_sentences_translation.search` · `GET /unstable/sentences` · passed 3/3 live tests, ~2009 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string | `"eng"` |
| `q` | yes | string | `"thank you"` |
| `sort` | yes | string | `"relevance"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "text.tatoeba_sentences_translation.search",
  "inputs": {
    "lang": "eng",
    "q": "thank you",
    "sort": "relevance",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://api.tatoeba.org.
Forms found: 1 (1 search).

