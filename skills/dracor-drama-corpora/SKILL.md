# DraCor (drama corpora)

Explore plays as data: lists of plays in Shakespeare, German, French, Russian and other corpora, with characters, and network statistics for each play.

- **Category:** education
- **Website:** https://dracor.org/doc/api
- **API:** https://dracor.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Character network statistics for a play

`education.dracor_drama_corpora_drama.get` · `GET /api/v1/corpora/{corpus}/plays/{play}/metrics` · passed 3/3 live tests, ~417 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `corpus` | yes | string | `"shake"` |
| `play` | yes | string | `"hamlet"` |

Example:

```json
{
  "action": "education.dracor_drama_corpora_drama.get",
  "inputs": {
    "corpus": "shake",
    "play": "hamlet"
  }
}
```

### Characters of a play with how much each speaks

`education.dracor_drama_corpora_drama2.get` · `GET /api/v1/corpora/{corpus}/plays/{play}/characters` · passed 3/3 live tests, ~1482 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `corpus` | yes | string | `"shake"` |
| `play` | yes | string | `"hamlet"` |

Example:

```json
{
  "action": "education.dracor_drama_corpora_drama2.get",
  "inputs": {
    "corpus": "shake",
    "play": "hamlet"
  }
}
```

## Site map

Crawled 1 page(s) on https://dracor.org.

