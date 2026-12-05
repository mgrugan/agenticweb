# Caltrans Live Traffic Data (CWWP2)

Get California highway chain-control status, message-sign text and roadside weather readings by Caltrans district.

- **Category:** travel
- **Website:** https://cwwp2.dot.ca.gov/documentation/
- **API:** https://cwwp2.dot.ca.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Chain control status, District 3 (Sacramento and Sierra)

`travel.us_caltrans_cwwp2_traffic.get` · `GET /data/d3/cc/ccStatusD03.json` · passed 3/3 live tests, ~415 ms

Example:

```json
{
  "action": "travel.us_caltrans_cwwp2_traffic.get",
  "inputs": {}
}
```

### Changeable message signs, District 7 (Los Angeles)

`travel.us_caltrans_cwwp2_traffic2.get` · `GET /data/d7/cms/cmsStatusD07.json` · passed 3/3 live tests, ~193 ms

Example:

```json
{
  "action": "travel.us_caltrans_cwwp2_traffic2.get",
  "inputs": {}
}
```

### Roadside weather stations, District 3

`travel.us_caltrans_cwwp2_traffic3.get` · `GET /data/d3/rwis/rwisStatusD03.json` · passed 3/3 live tests, ~103 ms

Example:

```json
{
  "action": "travel.us_caltrans_cwwp2_traffic3.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://cwwp2.dot.ca.gov.

