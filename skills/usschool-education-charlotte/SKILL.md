# Cato College of Education

The official website of Cato College of Education: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://education.charlotte.edu
- **API:** https://education.charlotte.edu/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cato College of Education

`education.usschool_education_c_news.search` · `GET /posts` · passed 3/3 live tests, ~825 ms

Latest news, announcements and notices published on the official website of Cato College of Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_education_c_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cato College of Education

`education.usschool_education_c_pages.search` · `GET /pages` · passed 3/3 live tests, ~1035 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cato College of Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_education_c_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cato College of Education

`education.usschool_education_c_search.search` · `GET /search` · passed 3/3 live tests, ~839 ms

Search all news and pages on the official website of Cato College of Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"charlotte"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_education_c_search.search",
  "inputs": {
    "search": "charlotte",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://education.charlotte.edu.

