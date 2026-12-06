# Community Partnership Charter School

The official website of Community Partnership Charter School (Brooklyn, NY): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://cpcsschool.org
- **API:** https://cpcsschool.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Partnership Charter School

`education.usk12_cpcsschool_news.search` · `GET /posts` · passed 3/3 live tests, ~2702 ms

Latest news, announcements and notices published on the official website of Community Partnership Charter School (Brooklyn, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cpcsschool_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Partnership Charter School

`education.usk12_cpcsschool_pages.search` · `GET /pages` · passed 3/3 live tests, ~2428 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Partnership Charter School (Brooklyn, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cpcsschool_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Partnership Charter Sc…

`education.usk12_cpcsschool_search.search` · `GET /search` · passed 3/3 live tests, ~4307 ms

Search all news and pages on the official website of Community Partnership Charter School (Brooklyn, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cpcsschool_search.search",
  "inputs": {
    "search": "opportunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cpcsschool.org.

