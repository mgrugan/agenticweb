# Divvy Chicago GBFS

Get system details and service regions for Chicago's Divvy bike share.

- **Category:** travel
- **Website:** https://divvybikes.com/system-data
- **API:** https://gbfs.divvybikes.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details

`travel.us_divvy_chicago_gbf_gbfs.get` · `GET /gbfs/en/system_information.json` · passed 3/3 live tests, ~127 ms

Example:

```json
{
  "action": "travel.us_divvy_chicago_gbf_gbfs.get",
  "inputs": {}
}
```

### Service regions

`travel.us_divvy_chicago_gbf_gbfs2.get` · `GET /gbfs/en/system_regions.json` · passed 3/3 live tests, ~123 ms

Example:

```json
{
  "action": "travel.us_divvy_chicago_gbf_gbfs2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://divvybikes.com.

