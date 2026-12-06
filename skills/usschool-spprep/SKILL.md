# St. Peter's Preparatory School

The official website of St. Peter's Preparatory School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://spprep.org
- **API:** https://spprep.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Peter's Preparatory School

`education.usschool_spprep_news.search` · `GET /posts` · passed 3/3 live tests, ~1067 ms

Latest news, announcements and notices published on the official website of St. Peter's Preparatory School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_spprep_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. Peter's Preparatory School

`education.usschool_spprep_pages.search` · `GET /pages` · passed 3/3 live tests, ~761 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. Peter's Preparatory School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_spprep_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Peter's Preparatory School

`education.usschool_spprep_search.search` · `GET /search` · passed 3/3 live tests, ~1401 ms

Search all news and pages on the official website of St. Peter's Preparatory School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"remembers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_spprep_search.search",
  "inputs": {
    "search": "remembers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://spprep.org.

