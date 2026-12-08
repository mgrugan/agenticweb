# FDIC BankFind

Official US bank data from the FDIC: find any insured bank, see its balance sheet history, branches, and the list of failed banks.

- **Category:** finance
- **Website:** https://api.fdic.gov/banks/docs/
- **API:** https://api.fdic.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find FDIC-insured banks by name

`finance.fdic_bankfind_banks.search` · `GET /banks/institutions` · passed 3/3 live tests, ~583 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"NAME:JPMorgan"` |
| `fields` | yes | string | `"NAME,CERT,CITY,STALP,ASSET,ACTIVE"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.fdic_bankfind_banks.search",
  "inputs": {
    "search": "NAME:JPMorgan",
    "fields": "NAME,CERT,CITY,STALP,ASSET,ACTIVE",
    "limit": 5
  }
}
```

### Get one bank by its FDIC certificate number

`finance.fdic_bankfind_banks.list` · `GET /banks/institutions` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filters` | yes | string | `"CERT:628"` |
| `fields` | yes | string | `"NAME,CERT,CITY,STALP,ASSET,DEP,ESTYMD,REGAGNT,WEBADDR"` |

Example:

```json
{
  "action": "finance.fdic_bankfind_banks.list",
  "inputs": {
    "filters": "CERT:628",
    "fields": "NAME,CERT,CITY,STALP,ASSET,DEP,ESTYMD,REGAGNT,WEBADDR"
  }
}
```

### Most recent US bank failures

`finance.fdic_bankfind_banks2.list` · `GET /banks/failures` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fields` | yes | string | `"NAME,FAILDATE,CITYST,COST,RESTYPE"` |
| `sort_by` | yes | string | `"FAILDATE"` |
| `sort_order` | yes | string | `"DESC"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.fdic_bankfind_banks2.list",
  "inputs": {
    "fields": "NAME,FAILDATE,CITYST,COST,RESTYPE",
    "sort_by": "FAILDATE",
    "sort_order": "DESC",
    "limit": 5
  }
}
```

### Quarterly financials (assets, deposits, net income) for a bank

`finance.fdic_bankfind_banks3.list` · `GET /banks/financials` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filters` | yes | string | `"CERT:628"` |
| `fields` | yes | string | `"REPDTE,ASSET,DEP,NETINC"` |
| `sort_by` | yes | string | `"REPDTE"` |
| `sort_order` | yes | string | `"DESC"` |
| `limit` | no | integer | `4` |

Example:

```json
{
  "action": "finance.fdic_bankfind_banks3.list",
  "inputs": {
    "filters": "CERT:628",
    "fields": "REPDTE,ASSET,DEP,NETINC",
    "sort_by": "REPDTE",
    "sort_order": "DESC",
    "limit": 4
  }
}
```

### Structure changes for a bank: mergers, name changes, branch openings and clos…

`finance.fdic_bankfind_banks.get` · `GET /banks/history` · passed 3/3 live tests, ~154 ms

Structure changes for a bank: mergers, name changes, branch openings and closings

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filters` | yes | string | `"CERT:628"` |
| `fields` | yes | string | `"INSTNAME,EFFDATE,CHANGECODE_DESC"` |
| `sort_by` | yes | string | `"EFFDATE"` |
| `sort_order` | yes | string | `"DESC"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.fdic_bankfind_banks.get",
  "inputs": {
    "filters": "CERT:628",
    "fields": "INSTNAME,EFFDATE,CHANGECODE_DESC",
    "sort_by": "EFFDATE",
    "sort_order": "DESC",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://api.fdic.gov.

