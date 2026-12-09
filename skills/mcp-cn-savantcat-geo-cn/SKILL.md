# 中文 AI 可引用性（GEO/AEO）体检

中文站能否被豆包/DeepSeek/文心/Kimi 抓取、读懂、引用：可引用性审计、信源池占位探测、五大指标测量、修复计划、观测时序追踪

Hosted MCP server `https://savantcat.cn/mcp-geo`, listed in the official MCP registry as `cn.savantcat/geo-cn`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **plan_fixes** (`tools.geo_cn_plan_fixes.get`): 按缺口生成优先修复计划（可直接交给客户或工程执行）。 两种用法：① 传 fail_ids（逗号分隔的自查项编号，如 "L1-3,L2-4"）；② 传 url，工具先审计再出计划。 返回：按权重排序的修复项、每项「为什么」「怎么补」「验收方式」。
- **list_signals** (`tools.geo_cn_list_signals.get`): 列出**已检测到的变化信号**（visibility 提升/退化等），带生命周期（first_seen / resolved_at）。 Args: status: open（未解决，默认）/ resolved（已解决）/ all limit: 最多返回条数
