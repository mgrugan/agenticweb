# Developing Virtue Secondary School

The official website of Developing Virtue Secondary School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://igdvs.org
- **API:** https://igdvs.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Developing Virtue Secondary School

`education.usschool_igdvs_news.search` · `GET /posts` · passed 3/3 live tests, ~1668 ms

Latest news, announcements and notices published on the official website of Developing Virtue Secondary School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_igdvs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Developing Virtue Secondary School

`education.usschool_igdvs_pages.search` · `GET /pages` · passed 3/3 live tests, ~1044 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Developing Virtue Secondary School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_igdvs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Developing Virtue Secondary School

`education.usschool_igdvs_search.search` · `GET /search` · passed 3/3 live tests, ~1101 ms

Search all news and pages on the official website of Developing Virtue Secondary School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tuesday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_igdvs_search.search",
  "inputs": {
    "search": "tuesday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://igdvs.org.

