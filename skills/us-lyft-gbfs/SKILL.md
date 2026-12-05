# Lyft Bike Share GBFS (NYC, Chicago, Boston, DC, Bay Area, Portland)

Get system details, regions and station lists for the big US bike-share systems run by Lyft.

- **Category:** travel
- **Website:** https://gbfs.org/
- **API:** https://gbfs.lyft.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System name, operator and time zone

`travel.us_lyft_gbfs_gbfs.get` · `GET /gbfs/2.3/{system}/en/system_information.json` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `system` | yes | string | `"bay"` |

Example:

```json
{
  "action": "travel.us_lyft_gbfs_gbfs.get",
  "inputs": {
    "system": "bay"
  }
}
```

### Regions within a system

`travel.us_lyft_gbfs_gbfs2.get` · `GET /gbfs/2.3/{system}/en/system_regions.json` · passed 3/3 live tests, ~28 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `system` | yes | string | `"bkn"` |

Example:

```json
{
  "action": "travel.us_lyft_gbfs_gbfs2.get",
  "inputs": {
    "system": "bkn"
  }
}
```

### Station names, locations and capacity

`travel.us_lyft_gbfs_gbfs3.get` · `GET /gbfs/2.3/{system}/en/station_information.json` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `system` | yes | string | `"pdx"` |

Example:

```json
{
  "action": "travel.us_lyft_gbfs_gbfs3.get",
  "inputs": {
    "system": "pdx"
  }
}
```

## Site map

Crawled 3 page(s) on https://gbfs.org.
Forms found: 9 (3 search).
Publishes llms.txt.

