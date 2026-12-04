# DataCite DOI Search

Search research data sets, theses, reports and open textbooks that have a DOI, and look up the organisations that publish them.

- **Category:** science
- **Website:** https://support.datacite.org/docs/api
- **API:** https://api.datacite.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search works registered with DataCite

`science.datacite_dois_papers.search` · `GET /dois` · passed 3/3 live tests, ~3591 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"open textbook"` |

Example:

```json
{
  "action": "science.datacite_dois_papers.search",
  "inputs": {
    "query": "open textbook"
  }
}
```

### Get an organisation that registers DOIs

`science.datacite_dois_organisations.get` · `GET /providers/{providerId}` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `providerId` | yes | string | `"cern"` |

Example:

```json
{
  "action": "science.datacite_dois_organisations.get",
  "inputs": {
    "providerId": "cern"
  }
}
```

## Site map

Crawled 3 page(s) on https://support.datacite.org.
Publishes llms.txt.

