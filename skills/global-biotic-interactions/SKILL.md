# Global Biotic Interactions (GloBI)

Find out what a species eats, what eats it, and what it pollinates or parasitises, from published records of interactions between species.

- **Category:** science
- **Website:** https://www.globalbioticinteractions.org
- **API:** https://api.globalbioticinteractions.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### What a species eats, or what eats it

`science.global_biotic_intera_biodiversity.get` · `GET /taxon/{taxon}/{interaction}` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `taxon` | yes | string | `"Danaus plexippus"` |
| `interaction` | yes | string | `"eats"` |
| `type` | yes | string | `"json"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "science.global_biotic_intera_biodiversity.get",
  "inputs": {
    "taxon": "Danaus plexippus",
    "interaction": "eats",
    "type": "json",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.globalbioticinteractions.org.
Publishes llms.txt.

