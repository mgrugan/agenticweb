# Education Next

Search research and opinion on US school policy, from tutoring and testing to school choice.

- **Category:** media
- **Website:** https://www.educationnext.org
- **API:** https://www.educationnext.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_education_next_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tutoring"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_education_next_news.search",
  "inputs": {
    "search": "tutoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.educationnext.org.
Forms found: 7 (3 search).

