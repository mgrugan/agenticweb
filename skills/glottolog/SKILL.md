# Glottolog (catalogue of the world's languages)

Get the classification, location, family and identifiers of any of the world's languages and dialects.

- **Category:** text
- **Website:** https://glottolog.org
- **API:** https://glottolog.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a language or family by Glottolog code

`text.glottolog_languages.get` · `GET /resource/languoid/id/{idFile}` · passed 3/3 live tests, ~1199 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `idFile` | yes | string | `"stan1293.json"` |

Example:

```json
{
  "action": "text.glottolog_languages.get",
  "inputs": {
    "idFile": "stan1293.json"
  }
}
```

## Site map

Crawled 3 page(s) on https://glottolog.org.
Forms found: 3 (3 search).

