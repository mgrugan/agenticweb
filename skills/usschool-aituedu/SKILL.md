# American International Theism University

The official website of American International Theism University: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.aituedu.org
- **API:** https://www.aituedu.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American International Theism University

`education.usschool_aituedu_news.search` · `GET /posts` · passed 3/3 live tests, ~2141 ms

Latest news, announcements and notices published on the official website of American International Theism University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_aituedu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American International Theism University

`education.usschool_aituedu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1829 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American International Theism University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_aituedu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American International Theism Un…

`education.usschool_aituedu_search.search` · `GET /search` · passed 3/3 live tests, ~2418 ms

Search all news and pages on the official website of American International Theism University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sensitivity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_aituedu_search.search",
  "inputs": {
    "search": "sensitivity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aituedu.org.
Publishes llms.txt.

