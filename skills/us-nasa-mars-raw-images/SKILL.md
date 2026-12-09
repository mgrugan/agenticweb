# NASA Mars Rover Raw Images

Get the latest raw photographs sent back by NASA's Perseverance rover on Mars, with camera, sol (Mars day) and capture time.

- **Category:** science
- **Website:** https://mars.nasa.gov/mars2020/multimedia/raw-images/
- **API:** https://mars.nasa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest raw images from the Perseverance rover

`science.us_nasa_mars_raw_ima_mars.get` · `GET /rss/api/` · passed 3/3 live tests, ~1417 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `feed` | yes | string | `"raw_images"` |
| `category` | yes | string | `"mars2020"` |
| `feedtype` | yes | string | `"json"` |
| `num` | yes | integer | `5` |
| `page` | no | integer |  |
| `sol` | no | integer |  |

Example:

```json
{
  "action": "science.us_nasa_mars_raw_ima_mars.get",
  "inputs": {
    "feed": "raw_images",
    "category": "mars2020",
    "feedtype": "json",
    "num": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://mars.nasa.gov.

