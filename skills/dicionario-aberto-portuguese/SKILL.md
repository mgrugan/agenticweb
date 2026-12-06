# Dicionário Aberto (Portuguese Dictionary)

Look up Portuguese words and their definitions, find words by their first letters, or get a random word for practice.

- **Category:** text
- **Website:** https://dicionario-aberto.net/
- **API:** https://api.dicionario-aberto.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a random Portuguese word

`text.dicionario_aberto_po_portuguese.get` · `GET /random` · passed 3/3 live tests, ~383 ms

Example:

```json
{
  "action": "text.dicionario_aberto_po_portuguese.get",
  "inputs": {}
}
```

### Get the definition of a Portuguese word

`text.dicionario_aberto_po_portuguese2.get` · `GET /word/{word}` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `word` | yes | string | `"escola"` |

Example:

```json
{
  "action": "text.dicionario_aberto_po_portuguese2.get",
  "inputs": {
    "word": "escola"
  }
}
```

### List Portuguese words starting with given letters

`text.dicionario_aberto_po_portuguese3.get` · `GET /prefix/{prefix}` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"escol"` |

Example:

```json
{
  "action": "text.dicionario_aberto_po_portuguese3.get",
  "inputs": {
    "prefix": "escol"
  }
}
```

## Site map

Crawled 1 page(s) on https://dicionario-aberto.net.

