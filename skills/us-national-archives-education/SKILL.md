# US National Archives Education Updates

Search the US National Archives' blog for teachers: primary sources, lesson ideas and classroom activities on American history and civics.

- **Category:** media
- **Website:** https://education.blogs.archives.gov
- **API:** https://education.blogs.archives.gov
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_national_archives_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"constitution"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_national_archives_news.search",
  "inputs": {
    "search": "constitution",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://education.blogs.archives.gov.
Forms found: 10 (3 search).

