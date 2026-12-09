# RAE Spanish Dictionary

Look up Spanish words in the Royal Spanish Academy dictionary: meanings, word type, synonyms and full verb conjugations.

- **Category:** text
- **Website:** https://rae-api.com/
- **API:** https://rae-api.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a random Spanish word

`text.rae_spanish_dictiona_spanish.get` · `GET /api/random` · passed 3/3 live tests, ~4089 ms

Example:

```json
{
  "action": "text.rae_spanish_dictiona_spanish.get",
  "inputs": {}
}
```

### Get meanings, synonyms and conjugations of a Spanish word

`text.rae_spanish_dictiona_spanish2.get` · `GET /api/words/{word}` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `word` | yes | string | `"escuela"` |

Example:

```json
{
  "action": "text.rae_spanish_dictiona_spanish2.get",
  "inputs": {
    "word": "escuela"
  }
}
```

## Site map

Crawled 3 page(s) on https://rae-api.com.
Forms found: 4 (4 search).

