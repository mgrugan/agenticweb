# RunWhere 润哪儿

Residency, PR and citizenship pathways for Chinese passport holders, with official sources.

Hosted MCP server `https://runwhere.app/mcp`, listed in the official MCP registry as `app.runwhere/runwhere`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **按条件匹配路径** (`tools.runwhere_find_programs.search`): 按中国护照申请人的目标身份、存款、年收入与收入来源、年龄、地区和可接受的居住强度，匹配海外长居/永居路径，返回每条是否符合、还差什么、居住和工作限制。金额默认按人民币填写。
- **搜索路径** (`tools.runwhere_search_programs.search`): 按关键词（中英文名称、国家、签证俗称，多个词用空格分隔）以及国家、类别、大区、状态列出路径，返回路径 id、摘要和链接。
- **列出收录国家** (`tools.runwhere_list_countries.get`): 列出收录的国家和地区、所属大区、路径数量和中国护照入境方式。
- **最近政策变动** (`tools.runwhere_recent_changes.get`): 按时间倒序列出各路径的政策变动（收紧、暂停、关闭、门槛调整），可按国家筛选，含即将生效的变动。
