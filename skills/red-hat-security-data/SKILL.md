# Red Hat Security Data

Red Hat's assessment of vulnerabilities: severity, affected Red Hat products and available fixes, searchable by software package.

- **Category:** security
- **Website:** https://docs.redhat.com/en/documentation/red_hat_security_data_api/1.0
- **API:** https://access.redhat.com
- **robots.txt:** 132 rules apply, crawl delay 10s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List vulnerabilities affecting a software package

`security.red_hat_security_dat_vulnerabilities.get` · `GET /hydra/rest/securitydata/cve.json` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"openssl"` |
| `per_page` | no | integer | `3` |

Example:

```json
{
  "action": "security.red_hat_security_dat_vulnerabilities.get",
  "inputs": {
    "package": "openssl",
    "per_page": 3
  }
}
```

### Get Red Hat's severity rating and fix status for a CVE

`security.red_hat_security_dat_vulnerabilities2.get` · `GET /hydra/rest/securitydata/cve/{cveId}.json` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cveId` | yes | string | `"CVE-2021-44228"` |

Example:

```json
{
  "action": "security.red_hat_security_dat_vulnerabilities2.get",
  "inputs": {
    "cveId": "CVE-2021-44228"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.redhat.com.

