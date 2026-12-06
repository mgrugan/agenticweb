# The 74 (US education news)

Search and read news and analysis about US schools, teachers, policy and education research from The 74.

- **Category:** media
- **Website:** https://www.the74million.org
- **API:** https://www.the74million.org
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest articles with full text

`media.us_the74_education_n_news.search` · `GET /wp-json/wp/v2/posts` · passed 3/3 live tests, ~488 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `per_page` | no | integer | `3` |
| `search` | no | string |  |

Example:

```json
{
  "action": "media.us_the74_education_n_news.search",
  "inputs": {
    "per_page": 3
  }
}
```

### Search articles by keyword (titles and links)

`media.us_the74_education_n_news2.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~1906 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tutoring"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_the74_education_n_news2.search",
  "inputs": {
    "search": "tutoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.the74million.org.
Forms found: 3 (2 search).

