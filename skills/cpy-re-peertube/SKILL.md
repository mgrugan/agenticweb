# PeerTube

The PeerTube API is built on HTTP(S) and is RESTful. You can use your favorite HTTP/REST library for your programming language to use PeerTube. The spec API is fully compatible with [openapi-generator](https://github.com/OpenAPITools/openapi-generator/wiki/API-client-generator-HOWTO) which generates

- **Category:** social
- **Website:** https://joinpeertube.org
- **API:** https://peertube2.cpy.re
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### List accounts

`social.cpy_re_peertube_accounts.list` · `GET /api/v1/accounts` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `start` | no | integer |  |
| `count` | no | integer | `15` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "social.cpy_re_peertube_accounts.list",
  "inputs": {
    "count": 15
  }
}
```

### Get instance public configuration

`social.cpy_re_peertube_config.get` · `GET /api/v1/config` · passed 3/3 live tests, ~123 ms

Example:

```json
{
  "action": "social.cpy_re_peertube_config.get",
  "inputs": {}
}
```

### Get instance custom homepage

`social.cpy_re_peertube_homepage.get` · `GET /api/v1/custom-pages/homepage/instance` · passed 3/3 live tests, ~100 ms

Example:

```json
{
  "action": "social.cpy_re_peertube_homepage.get",
  "inputs": {}
}
```

### Login prerequisite

`social.cpy_re_peertube_session.get` · `GET /api/v1/oauth-clients/local` · passed 3/3 live tests, ~100 ms

You need to retrieve a client id and secret before [logging in](#operation/getOAuthToken).

Example:

```json
{
  "action": "social.cpy_re_peertube_session.get",
  "inputs": {}
}
```

### List instances following the server

`social.cpy_re_peertube_instance_follows.list` · `GET /api/v1/server/followers` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state` | no | string (pending, accepted) |  |
| `actorType` | no | string (Person, Application, Group, Service, Organization) |  |
| `start` | no | integer |  |
| `count` | no | integer | `15` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "social.cpy_re_peertube_instance_follows.list",
  "inputs": {
    "count": 15
  }
}
```

### List instances followed by the server

`social.cpy_re_peertube_instance_follows.get` · `GET /api/v1/server/following` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state` | no | string (pending, accepted) |  |
| `actorType` | no | string (Person, Application, Group, Service, Organization) |  |
| `start` | no | integer |  |
| `count` | no | integer | `15` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "social.cpy_re_peertube_instance_follows.get",
  "inputs": {
    "count": 15
  }
}
```

## Site map

Crawled 3 page(s) on https://joinpeertube.org.

## Not used

- `/api/v1/abuses`: requires authentication
- `/api/v1/abuses/{abuseId}/messages`: requires authentication
- `/api/v1/accounts/{name}/followers`: requires authentication
- `/api/v1/accounts/{name}/ratings`: requires authentication
- `/api/v1/blocklist/status`: housekeeping endpoint (health/version), not useful to people
- `/api/v1/config/about`: housekeeping endpoint (health/version), not useful to people
- `/api/v1/config/custom`: requires authentication
- `/api/v1/jobs/{state}`: requires authentication
- `/api/v1/plugins`: requires authentication
- `/api/v1/plugins/available`: requires authentication
- `/api/v1/plugins/{npmName}`: requires authentication
- `/api/v1/plugins/{npmName}/registered-settings`: requires authentication
- `/api/v1/server/audit-logs`: requires authentication
- `/api/v1/server/blocklist/accounts`: requires authentication
- `/api/v1/server/blocklist/servers`: requires authentication
- …and 35 more

