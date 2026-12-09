# DfT Road Traffic Statistics (Great Britain)

Reference lists behind Great Britain's road traffic counts: regions, local authorities and count points, and annual average daily traffic flows.

- **Category:** government
- **Website:** https://roadtraffic.dft.gov.uk/docs/index.html
- **API:** https://roadtraffic.dft.gov.uk
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List annual average daily traffic flow by count point

`government.dft_road_traffic_transport.get` · `GET /api/average-annual-daily-flow` · passed 3/3 live tests, ~341 ms

Example:

```json
{
  "action": "government.dft_road_traffic_transport.get",
  "inputs": {}
}
```

### List local authorities used in traffic statistics

`government.dft_road_traffic_transport.list` · `GET /api/local-authorities` · passed 3/3 live tests, ~216 ms

Example:

```json
{
  "action": "government.dft_road_traffic_transport.list",
  "inputs": {}
}
```

### List regions used in traffic statistics

`government.dft_road_traffic_transport2.list` · `GET /api/regions` · passed 3/3 live tests, ~139 ms

Example:

```json
{
  "action": "government.dft_road_traffic_transport2.list",
  "inputs": {}
}
```

## Site map

Crawled 2 page(s) on https://roadtraffic.dft.gov.uk.
Forms found: 20 (0 search).

