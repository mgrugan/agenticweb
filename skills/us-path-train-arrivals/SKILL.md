# PATH Train Arrivals (Port Authority NY/NJ)

Get live next-train arrival times at every PATH station between New Jersey and Manhattan.

- **Category:** travel
- **Website:** https://www.panynj.gov/path/en/index.html
- **API:** https://www.panynj.gov
- **robots.txt:** 63 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Next trains at all PATH stations

`travel.us_path_train_arriva_transit.get` · `GET /bin/portauthority/ridepath.json` · passed 3/3 live tests, ~65 ms

Example:

```json
{
  "action": "travel.us_path_train_arriva_transit.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://www.panynj.gov.

