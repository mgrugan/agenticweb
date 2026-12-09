# NHS Organisation Data Service

Look up NHS organisations in England by ODS code, name or postcode: official name, status, address and role.

- **Category:** health
- **Website:** https://digital.nhs.uk/developer/api-catalogue/organisation-data-service-ord
- **API:** https://directory.spineservices.nhs.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get an NHS organisation by ODS code

`health.nhs_ods_organisation_nhs.get` · `GET /ORD/2-0-0/organisations/{code}` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"RRV"` |

Example:

```json
{
  "action": "health.nhs_ods_organisation_nhs.get",
  "inputs": {
    "code": "RRV"
  }
}
```

### Search NHS organisations by name

`health.nhs_ods_organisation_nhs.list` · `GET /ORD/2-0-0/organisations` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Name` | yes | string | `"Leeds"` |
| `Limit` | yes | integer | `5` |

Example:

```json
{
  "action": "health.nhs_ods_organisation_nhs.list",
  "inputs": {
    "Name": "Leeds",
    "Limit": 5
  }
}
```

### Find NHS organisations in a postcode area

`health.nhs_ods_organisation_nhs2.list` · `GET /ORD/2-0-0/organisations` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `PostCode` | yes | string | `"LS1"` |
| `Limit` | yes | integer | `5` |

Example:

```json
{
  "action": "health.nhs_ods_organisation_nhs2.list",
  "inputs": {
    "PostCode": "LS1",
    "Limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digital.nhs.uk.

