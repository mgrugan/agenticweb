# French Public Holidays

Official French government calendar of public holidays for mainland France and overseas territories, by year.

- **Category:** data
- **Website:** https://calendrier.api.gouv.fr/jours-feries/
- **API:** https://calendrier.api.gouv.fr
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### French public holidays in a given year

`data.france_jours_feries_holidays.get` · `GET /jours-feries/{zone}/{year}.json` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `zone` | yes | string | `"metropole"` |
| `year` | yes | integer | `2027` |

Example:

```json
{
  "action": "data.france_jours_feries_holidays.get",
  "inputs": {
    "zone": "metropole",
    "year": 2027
  }
}
```

## Site map

Crawled 1 page(s) on https://calendrier.api.gouv.fr.

