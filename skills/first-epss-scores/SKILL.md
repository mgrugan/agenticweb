# FIRST EPSS Exploit Prediction Scores

The probability that a vulnerability will be exploited in the next 30 days (EPSS), for prioritising which security issues matter. Also lists incident response teams worldwide.

- **Category:** security
- **Website:** https://www.first.org/epss/api
- **API:** https://api.first.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List security incident response teams that are FIRST members

`security.first_epss_scores_security.list` · `GET /data/v1/teams` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "security.first_epss_scores_security.list",
  "inputs": {
    "limit": 3
  }
}
```

### Get the exploit probability for one or more CVEs

`security.first_epss_scores_vulnerabilities.list` · `GET /data/v1/epss` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cve` | yes | string | `"CVE-2021-44228"` |

Example:

```json
{
  "action": "security.first_epss_scores_vulnerabilities.list",
  "inputs": {
    "cve": "CVE-2021-44228"
  }
}
```

### List the vulnerabilities most likely to be exploited

`security.first_epss_scores_vulnerabilities2.list` · `GET /data/v1/epss` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `order` | yes | string | `"!epss"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "security.first_epss_scores_vulnerabilities2.list",
  "inputs": {
    "order": "!epss",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.first.org.

