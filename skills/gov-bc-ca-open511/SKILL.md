# DriveBC's Open511

This API is DriveBC's implementation of the Open511 specification. It provides information about known road events (traffic accidents, construction, etc.) in British Columbia, Canada. Please note that you may experience issues when submitting requests to the delivery or test environment if using thi

- **Category:** data
- **Website:** http://www.drivebc.ca/
- **API:** https://api.open511.gov.bc.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lists the geographical areas (e.g. districts) that can be used to filter events

`data.gov_bc_ca_open511_resources.list` · `GET /areas` · passed 3/3 live tests, ~231 ms

Lists the geographical areas (e.g. districts) that can be used to filter events.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string (json, xml) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_open511_resources.list",
  "inputs": {}
}
```

### Lists road events

`data.gov_bc_ca_open511_resources2.list` · `GET /events` · passed 3/3 live tests, ~255 ms

The events resource provides information about road events (e.g. accidents, construction, special events). The response is a list of event elements matching the filtering parameters if any are provided.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string (json, xml) |  |
| `status` | no | string (ALL, ACTIVE, ARCHIVED) |  |
| `severity` | no | string |  |
| `jurisdiction` | no | string |  |
| `event_type` | no | string (CONSTRUCTION, SPECIAL_EVENT, INCIDENT, WEATHER_CONDITION, ROAD_CONDITION) |  |
| `created` | no | string |  |
| `updated` | no | string |  |
| `road_name` | no | string |  |
| `area_id` | no | string |  |
| `bbox` | no | string |  |

Example:

```json
{
  "action": "data.gov_bc_ca_open511_resources2.list",
  "inputs": {}
}
```

### Lists the jurisdictions publishing data through this Open511 API implementation

`data.gov_bc_ca_open511_resources.get` · `GET /jurisdiction` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string (json, xml) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_open511_resources.get",
  "inputs": {}
}
```

### Provides the geographical boundaries for all the jurisdictions

`data.gov_bc_ca_open511_resources2.get` · `GET /jurisdictiongeography` · passed 3/3 live tests, ~1183 ms

Provides the geographical boundaries for all the jurisdictions.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | no | string (json, xml) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_open511_resources2.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on http://www.drivebc.ca.

