# The Session (traditional Irish tunes)

Search thousands of traditional Irish jigs, reels and other tunes, with type, key and sheet-music notation.

- **Category:** media
- **Website:** https://thesession.org/api
- **API:** https://thesession.org
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search tunes by name

`media.the_session_music.search` · `GET /tunes/search` · passed 3/3 live tests, ~1409 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"kesh"` |
| `format` | yes | string | `"json"` |
| `perpage` | no | integer | `5` |

Example:

```json
{
  "action": "media.the_session_music.search",
  "inputs": {
    "q": "kesh",
    "format": "json",
    "perpage": 5
  }
}
```

### Get a tune with its settings in ABC notation

`media.the_session_music.get` · `GET /tunes/{id}` · passed 3/3 live tests, ~635 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `55` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "media.the_session_music.get",
  "inputs": {
    "id": 55,
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://thesession.org.
Forms found: 2 (0 search).
OpenSearch: https://thesession.org/opensearch.xml

