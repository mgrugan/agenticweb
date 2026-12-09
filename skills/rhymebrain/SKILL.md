# RhymeBrain

Find rhymes and invent blended words (portmanteaus) from any word - useful for slogans, jingles and naming.

- **Category:** text
- **Website:** https://rhymebrain.com/api.html
- **API:** https://rhymebrain.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Words that rhyme with a word

`text.rhymebrain_words.get` · `GET /talk` · passed 3/3 live tests, ~647 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `function` | yes | string | `"getRhymes"` |
| `word` | yes | string | `"brand"` |
| `maxResults` | no | integer | `10` |

Example:

```json
{
  "action": "text.rhymebrain_words.get",
  "inputs": {
    "function": "getRhymes",
    "word": "brand",
    "maxResults": 10
  }
}
```

### Invented blended words (portmanteaus) based on a word

`text.rhymebrain_naming.get` · `GET /talk` · passed 3/3 live tests, ~172 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `function` | yes | string | `"getPortmanteaus"` |
| `word` | yes | string | `"brand"` |
| `maxResults` | no | integer | `10` |

Example:

```json
{
  "action": "text.rhymebrain_naming.get",
  "inputs": {
    "function": "getPortmanteaus",
    "word": "brand",
    "maxResults": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://rhymebrain.com.
Forms found: 4 (0 search).

