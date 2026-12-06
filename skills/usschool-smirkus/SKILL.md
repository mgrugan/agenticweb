# Circus Smirkus

The official website of Circus Smirkus: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.smirkus.org
- **API:** https://www.smirkus.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Circus Smirkus

`education.usschool_smirkus_news.search` · `GET /posts` · passed 3/3 live tests, ~973 ms

Latest news, announcements and notices published on the official website of Circus Smirkus, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_smirkus_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Circus Smirkus

`education.usschool_smirkus_pages.search` · `GET /pages` · passed 3/3 live tests, ~1084 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Circus Smirkus.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_smirkus_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Circus Smirkus

`education.usschool_smirkus_search.search` · `GET /search` · passed 3/3 live tests, ~1419 ms

Search all news and pages on the official website of Circus Smirkus and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"audition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_smirkus_search.search",
  "inputs": {
    "search": "audition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.smirkus.org.

