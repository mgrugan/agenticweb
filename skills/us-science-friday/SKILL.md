# Science Friday

Search Science Friday's radio segments, articles and free classroom STEM activities.

- **Category:** media
- **Website:** https://www.sciencefriday.com
- **API:** https://www.sciencefriday.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_science_friday_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~401 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"volcano"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_science_friday_news.search",
  "inputs": {
    "search": "volcano",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.sciencefriday.com.
Forms found: 5 (3 search).

