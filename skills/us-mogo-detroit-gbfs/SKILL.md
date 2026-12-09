# MoGo GBFS (Detroit)

Get system details and station locations for Detroit's MoGo bike share.

- **Category:** travel
- **Website:** https://mogodetroit.org/
- **API:** https://det.publicbikesystem.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details

`travel.us_mogo_detroit_gbfs_gbfs.get` · `GET /customer/gbfs/v2/en/system_information` · passed 3/3 live tests, ~119 ms

Example:

```json
{
  "action": "travel.us_mogo_detroit_gbfs_gbfs.get",
  "inputs": {}
}
```

### Station names and locations

`travel.us_mogo_detroit_gbfs_gbfs2.get` · `GET /customer/gbfs/v2/en/station_information` · passed 3/3 live tests, ~27 ms

Example:

```json
{
  "action": "travel.us_mogo_detroit_gbfs_gbfs2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://mogodetroit.org.
Forms found: 6 (0 search).

