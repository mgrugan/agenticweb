# Latin WordNet

Look up Latin words: principal parts, part of speech, pronunciation and morphology.

- **Category:** text
- **Website:** https://latinwordnet.exeter.ac.uk
- **API:** https://latinwordnet.exeter.ac.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Latin lemma

`text.latin_wordnet_dictionary.get` · `GET /api/lemmas/{lemma}/{pos}/` · passed 3/3 live tests, ~364 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lemma` | yes | string | `"amo"` |
| `pos` | yes | string | `"v"` |

Example:

```json
{
  "action": "text.latin_wordnet_dictionary.get",
  "inputs": {
    "lemma": "amo",
    "pos": "v"
  }
}
```

## Site map

Crawled 3 page(s) on https://latinwordnet.exeter.ac.uk.

