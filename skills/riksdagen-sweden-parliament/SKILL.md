# Swedish Parliament (Riksdagen) Open Data

Swedish parliament documents and votes: government bills, committee reports, motions and laws, searchable by keyword, plus recorded votes.

- **Category:** government
- **Website:** https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/
- **API:** https://data.riksdagen.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List recorded votes in the Riksdag for a session

`government.riksdagen_sweden_par_parliament.get` · `GET /voteringlista/` · passed 3/3 live tests, ~1098 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `utformat` | yes | string | `"json"` |
| `rm` | no | string |  |
| `sz` | no | integer |  |

Example:

```json
{
  "action": "government.riksdagen_sweden_par_parliament.get",
  "inputs": {
    "utformat": "json"
  }
}
```

### Search Swedish parliamentary documents and laws

`government.riksdagen_sweden_par_legislation.get` · `GET /dokumentlista/` · passed 3/3 live tests, ~517 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sok` | yes | string | `"klimat"` |
| `utformat` | yes | string | `"json"` |
| `doktyp` | no | string |  |
| `sz` | no | integer |  |

Example:

```json
{
  "action": "government.riksdagen_sweden_par_legislation.get",
  "inputs": {
    "sok": "klimat",
    "utformat": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.riksdagen.se.

