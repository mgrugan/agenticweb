# Capital Bikeshare GBFS (Washington DC)

Get station locations and live bike and dock availability for Capital Bikeshare in the Washington DC area.

- **Category:** travel
- **Website:** https://capitalbikeshare.com/system-data
- **API:** https://gbfs.capitalbikeshare.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details

`travel.us_capital_bikeshare_gbfs.get` · `GET /gbfs/en/system_information.json` · passed 3/3 live tests, ~108 ms

Example:

```json
{
  "action": "travel.us_capital_bikeshare_gbfs.get",
  "inputs": {}
}
```

### Station names, locations and capacity

`travel.us_capital_bikeshare_gbfs2.get` · `GET /gbfs/en/station_information.json` · passed 3/3 live tests, ~191 ms

Example:

```json
{
  "action": "travel.us_capital_bikeshare_gbfs2.get",
  "inputs": {}
}
```

### Live bikes and docks available per station

`travel.us_capital_bikeshare_gbfs3.get` · `GET /gbfs/en/station_status.json` · passed 3/3 live tests, ~766 ms

Example:

```json
{
  "action": "travel.us_capital_bikeshare_gbfs3.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://capitalbikeshare.com.

