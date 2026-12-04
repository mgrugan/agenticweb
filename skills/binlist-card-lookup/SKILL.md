# Binlist Card Issuer Lookup

Find out which bank and country issued a payment card, and whether it is debit or credit, from the first 6 to 8 digits of the card number.

- **Category:** finance
- **Website:** https://binlist.net/
- **API:** https://lookup.binlist.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up the issuer of a card number prefix

`finance.binlist_card_lookup_cards.get` · `GET /{bin}` · passed 3/3 live tests, ~250 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `bin` | yes | string | `"45717360"` |

Example:

```json
{
  "action": "finance.binlist_card_lookup_cards.get",
  "inputs": {
    "bin": "45717360"
  }
}
```

## Site map

Crawled 2 page(s) on https://binlist.net.
Forms found: 1 (0 search).

