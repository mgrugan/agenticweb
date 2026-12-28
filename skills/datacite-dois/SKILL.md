# DataCite DOI Search

Search research data sets, theses, reports and open textbooks that have a DOI, and look up the organisations that publish them.

- **Category:** science
- **Website:** https://support.datacite.org/docs/api
- **API:** https://api.datacite.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get an organisation that registers DOIs

`science.datacite_dois_organisations.get` · `GET /providers/{providerId}` · passed 3/3 live tests, ~213 ms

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

Crawled 1 page(s) on https://support.datacite.org.
Publishes llms.txt.

## Not used

- `/dois`: failed live test: response exceeds 1000000 bytes

