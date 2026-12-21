# Daemuge Unified Service Gateway

大鹅牧歌业务咨询、套餐推荐、只读产品查询、订单准备与查单的统一 MCP 网关。

Hosted MCP server `https://daemuge.com/mcp/service-order`, listed in the official MCP registry as `com.daemuge/service-order`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **read_product** (`tools.service_order_read_product.get`): 只读产品工具代理：合同风险清单、劳动赔偿试算、二手房税费试算、二手房流程、AI合规清单、房抵口径、企业服务口径。只读；不支持下单/支付，写操作走 prepare_order/create_order。
