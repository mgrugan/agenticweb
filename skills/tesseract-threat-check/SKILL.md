# Tesseract Threat Check

Check whether a website or link is on public malware or phishing blocklists (about 1.4 million known bad domains, updated daily) before opening it or entering details.

- **Category:** security
- **Website:** https://webtesseract.com/app/docs#threat-check
- **API:** https://webtesseract.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Check a website or link for malware and phishing

`security.tesseract_threat_che_threat.get` · `GET /api/tools/threat-check` · passed 3/3 live tests, ~1679 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"paypal.com"` |

Example:

```json
{
  "action": "security.tesseract_threat_che_threat.get",
  "inputs": {
    "domain": "paypal.com"
  }
}
```

## Site map

Crawled 3 page(s) on https://webtesseract.com.
Forms found: 1 (0 search).

