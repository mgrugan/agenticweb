# Biki GBFS (Honolulu)

Get station locations and live availability for Honolulu's Biki bike share.

- **Category:** travel
- **Website:** https://gobiki.org/
- **API:** https://hon.publicbikesystem.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Station names and locations

`travel.us_biki_honolulu_gbf_gbfs.get` · `GET /customer/gbfs/v2/en/station_information` · passed 3/3 live tests, ~127 ms

Example:

```json
{
  "action": "travel.us_biki_honolulu_gbf_gbfs.get",
  "inputs": {}
}
```

### Live bikes and docks per station

`travel.us_biki_honolulu_gbf_gbfs.list` · `GET /customer/gbfs/v2/en/station_status` · passed 3/3 live tests, ~142 ms

Example:

```json
{
  "action": "travel.us_biki_honolulu_gbf_gbfs.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://gobiki.org.
Forms found: 6 (0 search).

