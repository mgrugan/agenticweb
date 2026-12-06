# Phoenix Christian Junior/Senior High School

The official website of Phoenix Christian Junior/Senior High School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.phoenixchristian.org
- **API:** https://www.phoenixchristian.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Phoenix Christian Junior/Senior High School

`education.usschool_phoenixchri_news.search` · `GET /posts` · passed 3/3 live tests, ~1737 ms

Latest news, announcements and notices published on the official website of Phoenix Christian Junior/Senior High School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_phoenixchri_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Phoenix Christian Junior/Senior High Sc…

`education.usschool_phoenixchri_pages.search` · `GET /pages` · passed 3/3 live tests, ~1088 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Phoenix Christian Junior/Senior High School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_phoenixchri_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Phoenix Christian Junior/Senior …

`education.usschool_phoenixchri_search.search` · `GET /search` · passed 3/3 live tests, ~1052 ms

Search all news and pages on the official website of Phoenix Christian Junior/Senior High School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_phoenixchri_search.search",
  "inputs": {
    "search": "spring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.phoenixchristian.org.

