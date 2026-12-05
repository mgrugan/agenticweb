# POGOH GBFS (Pittsburgh)

Get station locations and live availability for Pittsburgh's POGOH bike share.

- **Category:** travel
- **Website:** https://pogoh.com/
- **API:** https://pittsburgh.publicbikesystem.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Station names and locations

`travel.us_pogoh_pittsburgh_gbfs.get` · `GET /customer/gbfs/v2/en/station_information` · passed 3/3 live tests, ~535 ms

Example:

```json
{
  "action": "travel.us_pogoh_pittsburgh_gbfs.get",
  "inputs": {}
}
```

### Live bikes and docks per station

`travel.us_pogoh_pittsburgh_gbfs.list` · `GET /customer/gbfs/v2/en/station_status` · passed 3/3 live tests, ~415 ms

Example:

```json
{
  "action": "travel.us_pogoh_pittsburgh_gbfs.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://pogoh.com.
Forms found: 1 (0 search).

