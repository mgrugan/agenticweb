# OSV Open Source Vulnerabilities

Google's open database of security vulnerabilities in open-source packages: look up an advisory to see affected packages, versions and fixes.

- **Category:** security
- **Website:** https://google.github.io/osv.dev/api/
- **API:** https://api.osv.dev
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a vulnerability by its OSV, GHSA or CVE id

`security.osv_vulnerabilities_vulnerabilities.get` · `GET /v1/vulns/{id}` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"GHSA-jfh8-c2jp-5v3q"` |

Example:

```json
{
  "action": "security.osv_vulnerabilities_vulnerabilities.get",
  "inputs": {
    "id": "GHSA-jfh8-c2jp-5v3q"
  }
}
```

## Site map

Crawled 3 page(s) on https://google.github.io.

