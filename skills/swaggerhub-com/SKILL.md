# SwaggerHub Registry

# Overview Use SwaggerHub Registry API to access, manage, and update the following resources in SwaggerHub, bypassing the web interface: * APIs * Domains * Integrations * Projects * Templates SwaggerHub also provides the [User Management API](https://app.swaggerhub.com/apis-docs/swagger-hub/user-man

- **Category:** developer
- **Website:** https://support.smartbear.com/swaggerhub/message/
- **API:** https://api.swaggerhub.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search APIs

`developer.swaggerhub_apis.search` · `GET /apis` · passed 3/3 live tests, ~856 ms

This is a convenience alias for `GET /specs?specType=API`.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | no | string |  |
| `state` | no | string (ALL, PUBLISHED, UNPUBLISHED) |  |
| `page` | no | integer |  |
| `limit` | no | integer | `10` |
| `sort` | no | string (NAME, UPDATED, CREATED, OWNER, BEST_MATCH, …) |  |
| `order` | no | string (ASC, DESC) |  |

Example:

```json
{
  "action": "developer.swaggerhub_apis.search",
  "inputs": {
    "limit": 10
  }
}
```

### Search domains

`developer.swaggerhub_domains.search` · `GET /domains` · passed 3/3 live tests, ~859 ms

This is a convenience alias for `GET /specs?specType=DOMAIN`.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | no | string |  |
| `state` | no | string (ALL, PUBLISHED, UNPUBLISHED) |  |
| `page` | no | integer |  |
| `limit` | no | integer | `10` |
| `sort` | no | string (NAME, UPDATED, CREATED, OWNER, BEST_MATCH, …) |  |
| `order` | no | string (ASC, DESC) |  |

Example:

```json
{
  "action": "developer.swaggerhub_domains.search",
  "inputs": {
    "limit": 10
  }
}
```

### Retrieve a list of currently defined APIs, domains, and templates in APIs.jso…

`developer.swaggerhub_apis2.search` · `GET /specs` · passed 3/3 live tests, ~98 ms

Retrieve a list of currently defined APIs, domains, and templates in APIs.json format

| Input | Required | Type | Tested with |
|---|---|---|---|
| `specType` | no | string (API, DOMAIN, TEMPLATE, ANY) |  |
| `visibility` | no | string (PUBLIC, PRIVATE, ANY) |  |
| `state` | no | string (ALL, PUBLISHED, UNPUBLISHED) |  |
| `owner` | no | string |  |
| `query` | no | string |  |
| `page` | no | integer |  |
| `limit` | no | integer | `10` |
| `sort` | no | string (NAME, UPDATED, CREATED, OWNER, BEST_MATCH, …) |  |
| `order` | no | string (ASC, DESC) |  |

Example:

```json
{
  "action": "developer.swaggerhub_apis2.search",
  "inputs": {
    "limit": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://support.smartbear.com.

## Not used

- `/apis/{owner}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/apis/{owner}/{api}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/apis/{owner}/{api}/settings/default`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/apis/{owner}/{api}/{version}`: needs too many specific identifiers
- `/apis/{owner}/{api}/{version}/comments`: requires authentication
- `/apis/{owner}/{api}/{version}/integrations`: requires authentication
- `/apis/{owner}/{api}/{version}/integrations/{integrationId}`: requires authentication
- `/apis/{owner}/{api}/{version}/settings/lifecycle`: requires authentication
- `/apis/{owner}/{api}/{version}/settings/private`: requires authentication
- `/apis/{owner}/{api}/{version}/standardization`: requires authentication
- `/apis/{owner}/{api}/{version}/swagger.json`: needs too many specific identifiers
- `/apis/{owner}/{api}/{version}/swagger.yaml`: needs too many specific identifiers
- `/domains/{owner}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/domains/{owner}/{domain}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/domains/{owner}/{domain}/settings/default`: needs inputs we can't fill without guessing (e.g. a record ID)
- …and 16 more

