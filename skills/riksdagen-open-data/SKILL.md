# Swedish Parliament Open Data

Search documents of the Swedish Parliament, including the Swedish Code of Statutes (tax and accounting laws), bills and committee reports.

- **Category:** government
- **Website:** https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/
- **API:** https://data.riksdagen.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Swedish parliamentary documents and statutes

`government.riksdagen_open_data_law.get` · `GET /dokumentlista/` · passed 3/3 live tests, ~285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sok` | yes | string | `"skatt"` |
| `doktyp` | no | string |  |
| `utformat` | yes | string | `"json"` |
| `sz` | no | integer |  |
| `p` | no | integer |  |

Example:

```json
{
  "action": "government.riksdagen_open_data_law.get",
  "inputs": {
    "sok": "skatt",
    "utformat": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.riksdagen.se.

