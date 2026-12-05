# Kolada Municipal Key Figures (Sweden)

Key figures for every Swedish municipality and region, including local tax rates, costs per service and financial results by year.

- **Category:** government
- **Website:** https://www.kolada.se/
- **API:** https://api.kolada.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find key figures by title

`government.sweden_kolada_munici_kpis.get` · `GET /v3/kpi` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | yes | string | `"skattesats"` |

Example:

```json
{
  "action": "government.sweden_kolada_munici_kpis.get",
  "inputs": {
    "title": "skattesats"
  }
}
```

### Yearly values of a key figure for a municipality

`government.sweden_kolada_munici_kpis2.get` · `GET /v3/data/kpi/{kpi}/municipality/{municipality}` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `kpi` | yes | string | `"N00901"` |
| `municipality` | yes | string | `"0180"` |

Example:

```json
{
  "action": "government.sweden_kolada_munici_kpis2.get",
  "inputs": {
    "kpi": "N00901",
    "municipality": "0180"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.kolada.se.

