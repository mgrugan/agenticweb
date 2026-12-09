# Autobahn App API (Germany)

Roadworks, closures and traffic warnings on German motorways, for freight and logistics planning.

- **Category:** travel
- **Website:** https://autobahn.api.bund.dev/
- **API:** https://verkehr.autobahn.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List motorway ids

`travel.de_autobahn_roads.get` · `GET /o/autobahn/` · passed 3/3 live tests, ~235 ms

Example:

```json
{
  "action": "travel.de_autobahn_roads.get",
  "inputs": {}
}
```

### Roadworks on a motorway

`travel.de_autobahn_roads2.get` · `GET /o/autobahn/{roadId}/services/roadworks` · passed 3/3 live tests, ~566 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `roadId` | yes | string | `"A1"` |

Example:

```json
{
  "action": "travel.de_autobahn_roads2.get",
  "inputs": {
    "roadId": "A1"
  }
}
```

### Closures on a motorway

`travel.de_autobahn_roads3.get` · `GET /o/autobahn/{roadId}/services/closure` · passed 3/3 live tests, ~1187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `roadId` | yes | string | `"A1"` |

Example:

```json
{
  "action": "travel.de_autobahn_roads3.get",
  "inputs": {
    "roadId": "A1"
  }
}
```

### Current traffic warnings on a motorway

`travel.de_autobahn_roads4.get` · `GET /o/autobahn/{roadId}/services/warning` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `roadId` | yes | string | `"A1"` |

Example:

```json
{
  "action": "travel.de_autobahn_roads4.get",
  "inputs": {
    "roadId": "A1"
  }
}
```

## Site map

Crawled 1 page(s) on https://autobahn.api.bund.dev.

