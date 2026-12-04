# controllerdata.lacity.org

Open data published by controllerdata.lacity.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://controllerdata.lacity.org
- **API:** https://controllerdata.lacity.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### City Employee Payroll (Current)

`government.controllerdata_lacit_top1.get` · `GET /resource/g9h8-fvhu.json` · passed 3/3 live tests, ~322 ms

Payroll information for all Los Angeles City Employees including the City's three proprietary departments: Water and Power, Airports and Harbor. Data is updated bi-weekly by the Los Angeles City Controller's Office. Payroll information for employees of the Department of Water and Power is updated every three months.

Example:

```json
{
  "action": "government.controllerdata_lacit_top1.get",
  "inputs": {}
}
```

### City Revenue

`government.controllerdata_lacit_top4.get` · `GET /resource/hfus-a659.json` · passed 3/3 live tests, ~561 ms

City revenue including adopted, amended, budgeted and revenue collected since fiscal year 2012. Data is updated monthly.

Example:

```json
{
  "action": "government.controllerdata_lacit_top4.get",
  "inputs": {}
}
```

### Search the datasets published on controllerdata.lacity.org

`government.controllerdata_lacit_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~572 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"controllerdata.lacity.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.controllerdata_lacit_datasets.search",
  "inputs": {
    "domains": "controllerdata.lacity.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on controllerdata.lacity.org

`government.controllerdata_lacit_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~706 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"g9h8-fvhu"` |

Example:

```json
{
  "action": "government.controllerdata_lacit_rows.get",
  "inputs": {
    "dataset_id": "g9h8-fvhu"
  }
}
```

## Site map

Crawled 1 page(s) on https://controllerdata.lacity.org.

## Not used

- `/resource/ej7u-di9z.json`: failed live test: response exceeds 1000000 bytes
- `/resource/pggv-e4fn.json`: failed live test: response exceeds 1000000 bytes

