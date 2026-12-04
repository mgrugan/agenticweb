# Tatoeba Example Sentences

Find real example sentences in hundreds of languages with their translations, for vocabulary lessons and language practice.

- **Category:** text
- **Website:** https://tatoeba.org/
- **API:** https://tatoeba.org
- **robots.txt:** 10 rules apply, crawl delay 8s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one sentence with all of its translations

`text.tatoeba_example_sent_sentences.get` · `GET /en/api_v0/sentence/{sentenceId}` · passed 3/3 live tests, ~668 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sentenceId` | yes | integer | `1276` |

Example:

```json
{
  "action": "text.tatoeba_example_sent_sentences.get",
  "inputs": {
    "sentenceId": 1276
  }
}
```

### Search example sentences containing a word, with translations

`text.tatoeba_example_sent_sentences.search` · `GET /en/api_v0/search` · passed 3/3 live tests, ~747 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"escuela"` |
| `from` | yes | string | `"spa"` |
| `to` | no | string |  |
| `sort` | no | string |  |

Example:

```json
{
  "action": "text.tatoeba_example_sent_sentences.search",
  "inputs": {
    "query": "escuela",
    "from": "spa"
  }
}
```

## Site map

Crawled 3 page(s) on https://tatoeba.org.
Forms found: 5 (4 search).
OpenSearch: https://tatoeba.org/opensearch.xml

