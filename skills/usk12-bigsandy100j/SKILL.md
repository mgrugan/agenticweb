# Big Sandy School District No. 100J

The official website of Big Sandy School District No. 100J (Simla, CO): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://bigsandy100j.com
- **API:** https://bigsandy100j.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Big Sandy School District No. 100J

`education.usk12_bigsandy100j_news.search` · `GET /posts` · passed 3/3 live tests, ~2011 ms

Latest news, announcements and notices published on the official website of Big Sandy School District No. 100J (Simla, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bigsandy100j_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Big Sandy School District No. 100J

`education.usk12_bigsandy100j_pages.search` · `GET /pages` · passed 3/3 live tests, ~3806 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Big Sandy School District No. 100J (Simla, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bigsandy100j_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Big Sandy School District No. 100J

`education.usk12_bigsandy100j_search.search` · `GET /search` · passed 3/3 live tests, ~2732 ms

Search all news and pages on the official website of Big Sandy School District No. 100J (Simla, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"afternoon"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bigsandy100j_search.search",
  "inputs": {
    "search": "afternoon",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bigsandy100j.com.

