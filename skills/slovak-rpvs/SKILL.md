# Slovak Register of Public Sector Partners

Slovakia's register of companies that do business with the state and their beneficial owners: read partner records and beneficial owner records.

- **Category:** government
- **Website:** https://rpvs.gov.sk/opendatav2/swagger/index.html
- **API:** https://rpvs.gov.sk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List registered public sector partners

`government.slovak_rpvs_ownership.get` · `GET /opendatav2/PartneriVerejnehoSektora` · passed 3/3 live tests, ~134 ms

Example:

```json
{
  "action": "government.slovak_rpvs_ownership.get",
  "inputs": {}
}
```

### Get one public sector partner record

`government.slovak_rpvs_ownership2.get` · `GET /opendatav2/PartneriVerejnehoSektora/{id}` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `1` |

Example:

```json
{
  "action": "government.slovak_rpvs_ownership2.get",
  "inputs": {
    "id": 1
  }
}
```

### Get one beneficial owner record

`government.slovak_rpvs_ownership3.get` · `GET /opendatav2/KonecniUzivateliaVyhod/{id}` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `2` |

Example:

```json
{
  "action": "government.slovak_rpvs_ownership3.get",
  "inputs": {
    "id": 2
  }
}
```

## Site map

Crawled 1 page(s) on https://rpvs.gov.sk.

