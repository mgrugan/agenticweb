# German Foreign Office Travel and Safety Advice

The German Federal Foreign Office's travel and safety advice for every country, including whether a travel warning is in force (texts are in German).

- **Category:** travel
- **Website:** https://www.auswaertiges-amt.de/de/open-data-schnittstelle/736118
- **API:** https://www.auswaertiges-amt.de
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all countries with their warning status and content id

`travel.german_foreign_offic_travel.get` · `GET /opendata/travelwarning` · passed 3/3 live tests, ~289 ms

Example:

```json
{
  "action": "travel.german_foreign_offic_travel.get",
  "inputs": {}
}
```

### Get the full travel and safety advice for one country

`travel.german_foreign_offic_travel2.get` · `GET /opendata/travelwarning/{contentId}` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `contentId` | yes | integer | `199124` |

Example:

```json
{
  "action": "travel.german_foreign_offic_travel2.get",
  "inputs": {
    "contentId": 199124
  }
}
```

## Site map

Crawled 3 page(s) on https://www.auswaertiges-amt.de.
Forms found: 4 (4 search).

