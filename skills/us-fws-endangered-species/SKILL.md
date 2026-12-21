# US Fish and Wildlife Service Endangered Species (ECOS)

The official US list of threatened and endangered species, with common and scientific names and listing status.

- **Category:** science
- **Website:** https://ecos.fws.gov/ecp/services
- **API:** https://ecos.fws.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List species on the US endangered species list

`science.us_fws_endangered_sp_biodiversity.list` · `GET /ecp/pullreports/catalog/species/report/species` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "science.us_fws_endangered_sp_biodiversity.list",
  "inputs": {
    "format": "json",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://ecos.fws.gov.
Forms found: 7 (3 search).

