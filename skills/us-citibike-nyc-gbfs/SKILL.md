# Citi Bike NYC GBFS

Get the Citi Bike feed list, system details and service regions for New York City and Jersey City.

- **Category:** travel
- **Website:** https://citibikenyc.com/system-data
- **API:** https://gbfs.citibikenyc.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of available feeds

`travel.us_citibike_nyc_gbfs_gbfs.get` · `GET /gbfs/gbfs.json` · passed 3/3 live tests, ~22 ms

Example:

```json
{
  "action": "travel.us_citibike_nyc_gbfs_gbfs.get",
  "inputs": {}
}
```

### System details

`travel.us_citibike_nyc_gbfs_gbfs2.get` · `GET /gbfs/en/system_information.json` · passed 3/3 live tests, ~117 ms

Example:

```json
{
  "action": "travel.us_citibike_nyc_gbfs_gbfs2.get",
  "inputs": {}
}
```

### Service regions

`travel.us_citibike_nyc_gbfs_gbfs3.get` · `GET /gbfs/en/system_regions.json` · passed 3/3 live tests, ~110 ms

Example:

```json
{
  "action": "travel.us_citibike_nyc_gbfs_gbfs3.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://citibikenyc.com.

