# Bird Scooters GBFS (US cities)

Get system details for Bird's shared scooters in a US city.

- **Category:** travel
- **Website:** https://mds.bird.co/gbfs
- **API:** https://mds.bird.co
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### System details for a city

`travel.us_bird_gbfs_gbfs.get` · `GET /gbfs/v2/public/{city}/system_information.json` · passed 3/3 live tests, ~447 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `city` | yes | string | `"washington-dc"` |

Example:

```json
{
  "action": "travel.us_bird_gbfs_gbfs.get",
  "inputs": {
    "city": "washington-dc"
  }
}
```

## Site map

Crawled 1 page(s) on https://mds.bird.co.

