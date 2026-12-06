# We Are Teachers

Search classroom ideas, printable activities and practical advice written for US K-12 teachers.

- **Category:** media
- **Website:** https://www.weareteachers.com
- **API:** https://www.weareteachers.com
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_weareteachers_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~545 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fractions"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_weareteachers_news.search",
  "inputs": {
    "search": "fractions",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.weareteachers.com.
Forms found: 3 (3 search).

