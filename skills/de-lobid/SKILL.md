# lobid (German library catalogue and authority files)

Search the catalogue of German-speaking libraries and the German national authority file of people, places and subjects.

- **Category:** education
- **Website:** https://lobid.org
- **API:** https://lobid.org
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search books and media in German libraries

`education.de_lobid_library.search` · `GET /resources/search` · passed 3/3 live tests, ~1259 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Goethe Faust"` |
| `format` | yes | string | `"json"` |
| `size` | yes | integer | `5` |

Example:

```json
{
  "action": "education.de_lobid_library.search",
  "inputs": {
    "q": "Goethe Faust",
    "format": "json",
    "size": 5
  }
}
```

### Search people, organisations, places and subjects in the authority file

`education.de_lobid_library2.search` · `GET /gnd/search` · passed 3/3 live tests, ~1127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Hannah Arendt"` |
| `format` | yes | string | `"json"` |
| `size` | yes | integer | `3` |

Example:

```json
{
  "action": "education.de_lobid_library2.search",
  "inputs": {
    "q": "Hannah Arendt",
    "format": "json",
    "size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://lobid.org.
Forms found: 2 (2 search).

