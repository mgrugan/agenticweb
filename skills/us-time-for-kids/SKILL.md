# TIME for Kids

Search TIME for Kids, a news magazine written for US school children, for age-appropriate articles on current events.

- **Category:** media
- **Website:** https://www.timeforkids.com
- **API:** https://www.timeforkids.com
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_time_for_kids_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"space"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_time_for_kids_news.search",
  "inputs": {
    "search": "space",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.timeforkids.com.
Forms found: 8 (1 search).

