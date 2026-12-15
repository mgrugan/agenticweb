# DOI Resolver

Check that a DOI exists, see the web address it points to, and find which registration agency (Crossref, DataCite and others) issued it.

- **Category:** data
- **Website:** https://www.doi.org/the-identifier/resources/factsheets/doi-resolution-documentation
- **API:** https://doi.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Resolve a DOI to its target URL

`data.doi_handle_resolver_doi.get` · `GET /api/handles/{prefix}/{suffix}` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"10.1038"` |
| `suffix` | yes | string | `"nature12373"` |

Example:

```json
{
  "action": "data.doi_handle_resolver_doi.get",
  "inputs": {
    "prefix": "10.1038",
    "suffix": "nature12373"
  }
}
```

### Find which agency registered a DOI

`data.doi_handle_resolver_doi2.get` · `GET /doiRA/{prefix}/{suffix}` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"10.1038"` |
| `suffix` | yes | string | `"nature12373"` |

Example:

```json
{
  "action": "data.doi_handle_resolver_doi2.get",
  "inputs": {
    "prefix": "10.1038",
    "suffix": "nature12373"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.doi.org.
Forms found: 1 (0 search).

