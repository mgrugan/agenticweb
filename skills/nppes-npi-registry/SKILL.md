# US NPI Registry (NPPES)

Look up US healthcare providers and organisations by NPI number or name: taxonomy, addresses and status, for cleaning healthcare records.

- **Category:** health
- **Website:** https://npiregistry.cms.hhs.gov/api-page
- **API:** https://npiregistry.cms.hhs.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a provider by NPI number

`health.nppes_npi_registry_npi.get` · `GET /api/` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `version` | yes | string | `"2.1"` |
| `number` | yes | string | `"1245319599"` |

Example:

```json
{
  "action": "health.nppes_npi_registry_npi.get",
  "inputs": {
    "version": "2.1",
    "number": "1245319599"
  }
}
```

### Search healthcare organisations by name and state

`health.nppes_npi_registry_npi2.get` · `GET /api/` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `version` | yes | string | `"2.1"` |
| `organization_name` | yes | string | `"mayo clinic"` |
| `state` | no | string |  |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "health.nppes_npi_registry_npi2.get",
  "inputs": {
    "version": "2.1",
    "organization_name": "mayo clinic",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://npiregistry.cms.hhs.gov.

