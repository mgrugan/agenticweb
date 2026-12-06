# NASA Science Articles

Search NASA Science articles on planets, the Sun, Earth, the universe and how scientists study them.

- **Category:** media
- **Website:** https://science.nasa.gov
- **API:** https://science.nasa.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_nasa_science_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~340 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"europa"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_nasa_science_news.search",
  "inputs": {
    "search": "europa",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://science.nasa.gov.
Forms found: 8 (5 search).

