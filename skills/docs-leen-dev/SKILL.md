# Leen Security

- **Category:** web
- **Website:** https://docs.leen.dev
- **API:** https://api.leen.dev/v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get NVD Enrichment Data for CVEs

`web.docs_leen_enrichments.get` · `GET /enrichments/nvd` · passed 3/3 live tests, ~949 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cve` | no | string |  |
| `updatedSince` | no | string |  |
| `limit` | no | integer | `100` |
| `offset` | no | integer |  |
| `excludeTotal` | no | boolean |  |

Example:

```json
{
  "action": "web.docs_leen_enrichments.get",
  "inputs": {
    "limit": 100
  }
}
```

### List Integrations

`web.docs_leen_integration.list` · `GET /integrations/` · passed 3/3 live tests, ~219 ms

List every integration Leen supports, with optional filters. Unauthenticated, so it can be called before a connection exists. Integrations available only through Iris and deprecated integrations are left out unless requested. Icons are left out unless requested; logo_url, when set, points at the same logo.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `offset` | no | integer |  |
| `limit` | no | integer | `100` |
| `category` | no | string |  |
| `integration_id` | no | string |  |
| `include_iris_integrations` | no | boolean |  |
| `include_deprecated` | no | boolean |  |
| `include_icon` | no | boolean |  |

Example:

```json
{
  "action": "web.docs_leen_integration.list",
  "inputs": {
    "limit": 100
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.leen.dev.
Publishes llms.txt.

## Not used

- `/appsec/issues`: requires authentication
- `/appsec/issues/{issue_id}`: requires authentication
- `/configuration/users`: requires authentication
- `/configuration/users/{user_id}`: requires authentication
- `/cspm/alerts`: requires authentication
- `/cspm/compliance`: requires authentication
- `/cspm/compliance_findings`: requires authentication
- `/edr/alerts`: requires authentication
- `/edr/alerts/{alert_id}`: requires authentication
- `/edr/policies`: requires authentication
- `/entities/device-groups`: requires authentication
- `/entities/devices`: requires authentication
- `/entities/devices/{device_id}`: requires authentication
- `/grc/assessments`: requires authentication
- `/grc/assessments/{assessment_id}`: requires authentication
- …and 35 more

