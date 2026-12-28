# 好房價（houseguide.ai）台灣房市實價登錄與買方真話 MCP

Keyless Taiwan real estate & MOI LVR MCP: presale markups, indoor real-ping prices & builder audits.

Hosted MCP server `https://houseguide.ai/mcp`, listed in the official MCP registry as `ai.houseguide/taiwan-housing-truth`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **建案查價** (`tools.taiwan_housing_truth_inspect_presale_truth.get`): 查刊價、實登及實坪。
- **行政區房價** (`tools.taiwan_housing_truth_get_district_truth_prices.get`): 查近一年預售及成屋均價。
- **解約統計** (`tools.taiwan_housing_truth_scan_presale_cancellations.get`): 查預售簽約與解約占比。
- **公司履歷** (`tools.taiwan_housing_truth_audit_builder_or_constructor.get`): 查建商、營造、代銷實績。
- **跨區規格初篩** (`tools.taiwan_housing_truth_find_homes_by_budget_and_spe.search`): 用刊價估總價，篩公設比和站距。含車試算用區域預算。
- **交屋供給** (`tools.taiwan_housing_truth_scan_upcoming_handover_suppl.get`): 查各區兩年內預計交屋案數。
