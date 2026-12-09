# Ordbokene (official Norwegian dictionaries)

Look up words in the official Bokmal and Nynorsk dictionaries of Norwegian, with definitions and inflection.

- **Category:** text
- **Website:** https://ordbokene.no
- **API:** https://ord.uib.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a dictionary entry with definitions and inflection

`text.no_ordbokene_dictionary.get` · `GET /{dict}/article/{articleFile}` · passed 3/3 live tests, ~325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dict` | yes | string | `"bm"` |
| `articleFile` | yes | string | `"53308.json"` |

Example:

```json
{
  "action": "text.no_ordbokene_dictionary.get",
  "inputs": {
    "dict": "bm",
    "articleFile": "53308.json"
  }
}
```

### Find dictionary entry ids for a word

`text.no_ordbokene_dictionary.list` · `GET /api/articles` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `w` | yes | string | `"skole"` |
| `dict` | yes | string | `"bm,nn"` |
| `scope` | yes | string | `"e"` |

Example:

```json
{
  "action": "text.no_ordbokene_dictionary.list",
  "inputs": {
    "w": "skole",
    "dict": "bm,nn",
    "scope": "e"
  }
}
```

## Site map

Crawled 3 page(s) on https://ordbokene.no.
Forms found: 2 (2 search).

