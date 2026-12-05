# Zinn Education Project

Search free people's-history lessons, articles and teaching materials for US middle and high school classrooms.

- **Category:** media
- **Website:** https://www.zinnedproject.org
- **API:** https://www.zinnedproject.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_zinn_education_pr_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~497 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reconstruction"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_zinn_education_pr_news.search",
  "inputs": {
    "search": "reconstruction",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.zinnedproject.org.
Forms found: 7 (6 search).

