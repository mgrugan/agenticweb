# NuGet .NET Packages

Search the NuGet catalogue of .NET packages by keyword and see total downloads, versions and owners.

- **Category:** developer
- **Website:** https://learn.microsoft.com/en-us/nuget/api/search-query-service-resource
- **API:** https://azuresearch-usnc.nuget.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search .NET packages with total download counts

`developer.nuget_packages_packages.search` · `GET /query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"json"` |
| `take` | no | integer |  |
| `prerelease` | no | boolean |  |

Example:

```json
{
  "action": "developer.nuget_packages_packages.search",
  "inputs": {
    "q": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://learn.microsoft.com.
Publishes llms.txt.

