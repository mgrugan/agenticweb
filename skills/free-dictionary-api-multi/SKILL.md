# FreeDictionaryAPI.com

Dictionary entries in many languages, based on Wiktionary: definitions, pronunciations, synonyms and translations of a word.

- **Category:** text
- **Website:** https://freedictionaryapi.com/
- **API:** https://freedictionaryapi.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Definitions, synonyms and translations of a word

`text.free_dictionary_api_dictionary.get` · `GET /api/v1/entries/{language}/{word}` · passed 3/3 live tests, ~167 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `language` | yes | string | `"en"` |
| `word` | yes | string | `"brand"` |

Example:

```json
{
  "action": "text.free_dictionary_api_dictionary.get",
  "inputs": {
    "language": "en",
    "word": "brand"
  }
}
```

## Site map

Crawled 3 page(s) on https://freedictionaryapi.com.
Forms found: 1 (0 search).

