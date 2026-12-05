# Biketown GBFS (Portland, Oregon)

Get system details and station locations for Portland's Biketown bike share.

- **Category:** travel
- **Website:** https://biketownpdx.com/system-data
- **API:** https://gbfs.biketownpdx.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details

`travel.us_biketown_portland_gbfs.get` · `GET /gbfs/en/system_information.json` · passed 3/3 live tests, ~718 ms

Example:

```json
{
  "action": "travel.us_biketown_portland_gbfs.get",
  "inputs": {}
}
```

### Station names, locations and capacity

`travel.us_biketown_portland_gbfs2.get` · `GET /gbfs/en/station_information.json` · passed 3/3 live tests, ~65 ms

Example:

```json
{
  "action": "travel.us_biketown_portland_gbfs2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://biketownpdx.com.

