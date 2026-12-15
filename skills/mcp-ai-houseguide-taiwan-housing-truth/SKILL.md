# 好房價（houseguide.ai）台灣房市實價登錄與買方真話 MCP

Keyless Taiwan real estate & MOI LVR MCP: presale markups, indoor real-ping prices & builder audits.

Hosted MCP server `https://houseguide.ai/mcp`, listed in the official MCP registry as `ai.houseguide/taiwan-housing-truth`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **查詢預售屋／新建案真實價格、開價溢價率、室內實坪單價與解約紀錄** (`tools.taiwan_housing_truth_inspect_presale_truth.get`): 依建案名稱、縣市或行政區搜尋台灣預售屋、預推案與新成屋，並列：刊載開價 vs 官方實價登錄價差（%）、公開公設比與換算室內實坪單價（萬／室內坪）、30 坪公設耗費金額、實登解約筆數、預計交屋日與標準建案報告連結。
- **查詢各行政區預售屋「開價 vs 實價登錄」溢價落差排行** (`tools.taiwan_housing_truth_rank_asking_vs_lvr_markup.get`): 統計同時具備公開刊載開價與官方實價登錄參考單價的在售預售案（每區至少 3 案），排序各行政區「刊載開價高出實登單價」的中位數百分比，協助買方判斷區域開價溢價幅度。
- **查詢台灣各行政區實價登錄均價、預售成屋價差與室內實坪換算** (`tools.taiwan_housing_truth_get_district_truth_prices.get`): 查詢台灣已發布行政區近一年官方住宅實價登錄均價（不含車位，排除親友特殊交易與解約），並列預售屋 vs 成屋分段單價、有效成交筆數，以及依 33% 新案公設比換算之室內實坪等效單價。不計算縣市層級均價。
- **查詢預售屋實價登錄解約筆數與解約佔比** (`tools.taiwan_housing_truth_scan_presale_cancellations.get`): 查詢好房價收錄之預售與新成屋建案中，內政部實價登錄註記「解約」的縣市、行政區彙總或個別建案簽約筆數與解約佔比（登錄滿 20 筆始計算佔比；不含解約原因推論）。
- **查核建商、營造廠或代銷公司的歷史完工實績與在售建案** (`tools.taiwan_housing_truth_audit_builder_or_constructor.get`): 輸入建設公司（起造／投資建設）、營造廠（承造施工）或代銷公司名稱，查詢好房價收錄之建案總數、已完工實績案數 vs 預售新案數（客觀檢視是否有歷史完工紀錄）、分布區域與各案報告連結。
- **依總預算、房型、低公設比與捷運步行圈跨區篩選預售屋與新建案** (`tools.taiwan_housing_truth_find_homes_by_budget_and_spe.search`): 針對買方跨區決策問題（如「總價 1,500 萬內兩房捷運 800 公尺內有哪些預售案？」「公設比 33% 以下的新案？」），從已核驗目錄篩選符合預算、房數、公設比或捷運站距（<=300m／<=800m）的建案。
