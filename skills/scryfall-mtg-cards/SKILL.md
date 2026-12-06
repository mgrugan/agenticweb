# Scryfall

Magic: The Gathering card search: card text, type, set, artwork and current market prices.

- **Category:** entertainment
- **Website:** https://scryfall.com/docs/api
- **API:** https://api.scryfall.com
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a card by (approximate) name

`entertainment.scryfall_mtg_cards_cards.get` · `GET /cards/named` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fuzzy` | yes | string | `"lightning bolt"` |

Example:

```json
{
  "action": "entertainment.scryfall_mtg_cards_cards.get",
  "inputs": {
    "fuzzy": "lightning bolt"
  }
}
```

## Site map

Crawled 3 page(s) on https://scryfall.com.
Forms found: 4 (3 search).
OpenSearch: https://scryfall.com/opensearch.xml

