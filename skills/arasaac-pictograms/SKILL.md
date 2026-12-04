# ARASAAC Pictograms

Find free picture symbols for words in many languages, used for visual timetables, communication boards and special educational needs support.

- **Category:** education
- **Website:** https://arasaac.org/developers/api
- **API:** https://api.arasaac.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find the best matching picture symbols for a word

`education.arasaac_pictograms_pictograms.search` · `GET /v1/pictograms/{locale}/bestsearch/{text}` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `locale` | yes | string | `"en"` |
| `text` | yes | string | `"toothbrush"` |

Example:

```json
{
  "action": "education.arasaac_pictograms_pictograms.search",
  "inputs": {
    "locale": "en",
    "text": "toothbrush"
  }
}
```

### Search all picture symbols related to a word

`education.arasaac_pictograms_pictograms2.search` · `GET /v1/pictograms/{locale}/search/{text}` · passed 3/3 live tests, ~275 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `locale` | yes | string | `"en"` |
| `text` | yes | string | `"school"` |

Example:

```json
{
  "action": "education.arasaac_pictograms_pictograms2.search",
  "inputs": {
    "locale": "en",
    "text": "school"
  }
}
```

### Get the details and keywords of one picture symbol

`education.arasaac_pictograms_pictograms.get` · `GET /v1/pictograms/{locale}/{pictogramId}` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `locale` | yes | string | `"en"` |
| `pictogramId` | yes | integer | `2349` |

Example:

```json
{
  "action": "education.arasaac_pictograms_pictograms.get",
  "inputs": {
    "locale": "en",
    "pictogramId": 2349
  }
}
```

## Site map

Crawled 1 page(s) on https://arasaac.org.

