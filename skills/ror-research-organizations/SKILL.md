# Research Organization Registry (ROR)

Look up universities and research institutions worldwide: official name, other names, country, city, website and type.

- **Category:** education
- **Website:** https://ror.readme.io/
- **API:** https://api.ror.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search universities and research institutions by name

`education.ror_research_organiz_universities.search` · `GET /v2/organizations` · passed 3/3 live tests, ~212 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"oxford"` |

Example:

```json
{
  "action": "education.ror_research_organiz_universities.search",
  "inputs": {
    "query": "oxford"
  }
}
```

### Get one institution by ROR id

`education.ror_research_organiz_universities.get` · `GET /v2/organizations/{rorId}` · passed 3/3 live tests, ~178 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `rorId` | yes | string | `"052gg0110"` |

Example:

```json
{
  "action": "education.ror_research_organiz_universities.get",
  "inputs": {
    "rorId": "052gg0110"
  }
}
```

## Site map

Crawled 3 page(s) on https://ror.readme.io.
Publishes llms.txt.

