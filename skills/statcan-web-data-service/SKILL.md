# Statistics Canada Web Data Service

Get Statistics Canada's code lists (units, frequencies, classifications), see which tables changed on a date, and get the download link for any full table.

- **Category:** government
- **Website:** https://www.statcan.gc.ca/en/developers/wds/user-guide
- **API:** https://www150.statcan.gc.ca
- **robots.txt:** 59 rules apply, crawl delay 2s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all code lists used in Statistics Canada data

`government.statcan_web_data_ser_statistics.list` · `GET /t1/wds/rest/getCodeSets` · passed 3/3 live tests, ~140 ms

Example:

```json
{
  "action": "government.statcan_web_data_ser_statistics.list",
  "inputs": {}
}
```

### List the tables updated on a given date

`government.statcan_web_data_ser_statistics.get` · `GET /t1/wds/rest/getChangedCubeList/{date}` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2026-12-01"` |

Example:

```json
{
  "action": "government.statcan_web_data_ser_statistics.get",
  "inputs": {
    "date": "2026-12-01"
  }
}
```

### Get the CSV download link for a full table

`government.statcan_web_data_ser_statistics2.get` · `GET /t1/wds/rest/getFullTableDownloadCSV/{productId}/{lang}` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `productId` | yes | string | `"14100287"` |
| `lang` | yes | string | `"en"` |

Example:

```json
{
  "action": "government.statcan_web_data_ser_statistics2.get",
  "inputs": {
    "productId": "14100287",
    "lang": "en"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.statcan.gc.ca.
Forms found: 3 (3 search).

