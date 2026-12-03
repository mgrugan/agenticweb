# DriveBC's Open511

This API is DriveBC's implementation of the Open511 specification. It provides information about known road events (traffic accidents, construction, etc.) in British Columbia, Canada. Please note that you may experience issues when submitting requests to the delivery or test environment if using thi

- **Category:** data
- **Website:** http://www.drivebc.ca/
- **API:** https://api.open511.gov.bc.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lists the geographical areas (e.g. districts) that can be used to filter events

`data.gov_bc_ca_open511_resources.list` · `GET /areas` · passed 3/3 live tests, ~735 ms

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

## Site map

Crawled 1 page(s) on http://www.drivebc.ca.

## Not used

- `/events`: failed live test: HTTP 429
- `/jurisdiction`: failed live test: HTTP 429
- `/jurisdictiongeography`: failed live test: HTTP 429

