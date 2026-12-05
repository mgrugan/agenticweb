# Bluebikes GBFS (Boston)

Get station locations and live bike and dock availability for Boston's Bluebikes.

- **Category:** travel
- **Website:** https://bluebikes.com/system-data
- **API:** https://gbfs.bluebikes.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details

`travel.us_bluebikes_boston_gbfs.get` · `GET /gbfs/en/system_information.json` · passed 3/3 live tests, ~114 ms

Example:

```json
{
  "action": "travel.us_bluebikes_boston_gbfs.get",
  "inputs": {}
}
```

### Station names, locations and capacity

`travel.us_bluebikes_boston_gbfs2.get` · `GET /gbfs/en/station_information.json` · passed 3/3 live tests, ~829 ms

Example:

```json
{
  "action": "travel.us_bluebikes_boston_gbfs2.get",
  "inputs": {}
}
```

### Live bikes and docks available per station

`travel.us_bluebikes_boston_gbfs3.get` · `GET /gbfs/en/station_status.json` · passed 3/3 live tests, ~1405 ms

Example:

```json
{
  "action": "travel.us_bluebikes_boston_gbfs3.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://bluebikes.com.

