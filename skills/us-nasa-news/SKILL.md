# NASA News and Articles

Search and read NASA's news releases and feature articles about missions, discoveries and people.

- **Category:** media
- **Website:** https://www.nasa.gov/news/
- **API:** https://www.nasa.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest articles with full text

`media.us_nasa_news_news.search` · `GET /wp-json/wp/v2/posts` · passed 3/3 live tests, ~250 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `per_page` | no | integer | `3` |
| `search` | no | string |  |

Example:

```json
{
  "action": "media.us_nasa_news_news.search",
  "inputs": {
    "per_page": 3
  }
}
```

### Search articles by keyword (titles and links)

`media.us_nasa_news_news2.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"artemis"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_nasa_news_news2.search",
  "inputs": {
    "search": "artemis",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.nasa.gov.
Forms found: 10 (6 search).

