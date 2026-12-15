# Library of Congress ISO Language and Country Codes

Authoritative lookups for ISO 639 language codes and MARC country codes: check a code is valid and get its official name.

- **Category:** data
- **Website:** https://id.loc.gov/vocabulary/iso639-2.html
- **API:** https://id.loc.gov
- **robots.txt:** 2 rules apply, crawl delay 3s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a language by its 3-letter ISO 639-2 code

`data.loc_iso_language_cou_languages.get` · `GET /vocabulary/iso639-2/{code}.json` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"eng"` |

Example:

```json
{
  "action": "data.loc_iso_language_cou_languages.get",
  "inputs": {
    "code": "eng"
  }
}
```

### Get a language by its 2-letter ISO 639-1 code

`data.loc_iso_language_cou_languages2.get` · `GET /vocabulary/iso639-1/{code}.json` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"de"` |

Example:

```json
{
  "action": "data.loc_iso_language_cou_languages2.get",
  "inputs": {
    "code": "de"
  }
}
```

### Find language codes by language name

`data.loc_iso_language_cou_languages.search` · `GET /vocabulary/iso639-2/suggest2` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"german"` |
| `count` | no | integer | `5` |

Example:

```json
{
  "action": "data.loc_iso_language_cou_languages.search",
  "inputs": {
    "q": "german",
    "count": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://id.loc.gov.

