# Global University of the Assemblies of God

The official website of Global University of the Assemblies of God: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://globaluniversity.edu
- **API:** https://globaluniversity.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Global University of the Assemblies of God

`education.usschool_globalunive_news.search` · `GET /posts` · passed 3/3 live tests, ~1949 ms

Latest news, announcements and notices published on the official website of Global University of the Assemblies of God, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_globalunive_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Global University of the Assemblies of God

`education.usschool_globalunive_pages.search` · `GET /pages` · passed 3/3 live tests, ~1816 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Global University of the Assemblies of God.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_globalunive_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Global University of the Assembl…

`education.usschool_globalunive_search.search` · `GET /search` · passed 3/3 live tests, ~1218 ms

Search all news and pages on the official website of Global University of the Assemblies of God and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ryder"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_globalunive_search.search",
  "inputs": {
    "search": "ryder",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://globaluniversity.edu.
Publishes llms.txt.

