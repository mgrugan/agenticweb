# NuGet (.NET Package Registry)

The .NET package registry: list every published version of a package and get its release history, dependencies and licence.

- **Category:** developer
- **Website:** https://learn.microsoft.com/en-us/nuget/api/overview
- **API:** https://api.nuget.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all published versions of a .NET package

`developer.nuget_package_regist_packages.get` · `GET /v3-flatcontainer/{packageId}/index.json` · passed 3/3 live tests, ~15 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `packageId` | yes | string | `"newtonsoft.json"` |

Example:

```json
{
  "action": "developer.nuget_package_regist_packages.get",
  "inputs": {
    "packageId": "newtonsoft.json"
  }
}
```

### Get a .NET package's release history with dependencies and licence

`developer.nuget_package_regist_packages2.get` · `GET /v3/registration5-semver1/{packageId}/index.json` · passed 3/3 live tests, ~18 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `packageId` | yes | string | `"serilog"` |

Example:

```json
{
  "action": "developer.nuget_package_regist_packages2.get",
  "inputs": {
    "packageId": "serilog"
  }
}
```

## Site map

Crawled 3 page(s) on https://learn.microsoft.com.
Publishes llms.txt.

