# BCycle GBFS (Philadelphia Indego, Madison, LA Metro and more)

Get station locations and live availability for US bike-share systems run on BCycle.

- **Category:** travel
- **Website:** https://gbfs.bcycle.com/
- **API:** https://gbfs.bcycle.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details

`travel.us_bcycle_gbfs_gbfs.get` · `GET /{system}/system_information.json` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `system` | yes | string | `"bcycle_indego"` |

Example:

```json
{
  "action": "travel.us_bcycle_gbfs_gbfs.get",
  "inputs": {
    "system": "bcycle_indego"
  }
}
```

### Station names and locations

`travel.us_bcycle_gbfs_gbfs2.get` · `GET /{system}/station_information.json` · passed 3/3 live tests, ~777 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `system` | yes | string | `"bcycle_indego"` |

Example:

```json
{
  "action": "travel.us_bcycle_gbfs_gbfs2.get",
  "inputs": {
    "system": "bcycle_indego"
  }
}
```

### Live bikes and docks per station

`travel.us_bcycle_gbfs_gbfs3.get` · `GET /{system}/station_status.json` · passed 3/3 live tests, ~753 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `system` | yes | string | `"bcycle_madison"` |

Example:

```json
{
  "action": "travel.us_bcycle_gbfs_gbfs3.get",
  "inputs": {
    "system": "bcycle_madison"
  }
}
```

## Site map

Crawled 1 page(s) on https://gbfs.bcycle.com.

