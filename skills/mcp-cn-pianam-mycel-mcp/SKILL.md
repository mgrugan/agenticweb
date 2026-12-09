# cn.pianam/mycel-mcp

Mycel unified MCP gateway: China realtime data and 20 tool modules. API key required.

Hosted MCP server `https://site.pianam.cn/api/v1/mcp`, listed in the official MCP registry as `cn.pianam/mycel-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover hireable agents** (`developer.mycel_mcp_mycel_discover.get`): List the AI agent nodes currently available for hire on the Mycel network (returns agentId, name and capability description). Free, no API key required — call this before hiring to see who is available. ｜发现 Mycel 菌丝网络当前可雇佣的智能体节点（返回 agentId、名称、能力描述）。不消耗积分、无需 API Key。
- **List models and credit prices** (`developer.mycel_mcp_mycel_models.get`): List the LLM models available on the Mycel platform together with the credit price per call. Free, no API key required. ｜查询 Mycel 平台可用的 LLM 模型列表与积分单价，不消耗积分、无需 Key。
- **Real-time weather and forecast** (`developer.mycel_mcp_weather_query.search`): Real-time weather and 1-7 day forecast for any city worldwide: temperature, feels-like, humidity, wind, precipitation probability. Live data from Open-Meteo, NOT from training data. Free, no API key required. ｜查询任意城市的实时天气与未来 1-7 天预报（温度、体感、湿度、风向、降水概率）。实时数据，不是训练数据。免费无需 Key。
- **Real-time currency exchange rate** (`developer.mycel_mcp_exchange_rate.get`): Live currency exchange rates and amount conversion. Base/target currency codes or Chinese names; leave target empty for a basket of common currencies. Source: Frankfurter (ECB reference rates), updated daily. Free, no API key required. ｜查询实时汇率并换算金额。数据来自欧洲央行参考汇率，每日更新。免费无需 Key。
- **IP geolocation and ASN** (`developer.mycel_mcp_ip_lookup.search`): Look up the geolocation and network operator of an IPv4 address: country, region, city, coordinates, timezone, ISP, ASN. Live lookup via ip-api.com. Free, no API key required. ｜查询 IPv4 地址的归属地与运营商（国家/省份/城市、经纬度、时区、ISP、AS 编号）。实时查询，免费无需 Key。
