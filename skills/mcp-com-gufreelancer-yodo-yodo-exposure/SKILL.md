# com.gufreelancer.yodo/yodo-exposure

有方经营站公开页面与逐页曝光状态的只读查询入口

Hosted MCP server `https://yodo.gufreelancer.com/mcp`, listed in the official MCP registry as `com.gufreelancer.yodo/yodo-exposure`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **连通性检查** (`tools.yodo_exposure_ping.get`): 返回协议版本，不读取或修改任何业务数据
- **公开页面清单** (`tools.yodo_exposure_list_public_pages.get`): 返回本站当前已发布且公网可索引的页面地址（与 sitemap 同源），支持 limit 与 prefix 过滤
- **逐页曝光状态** (`tools.yodo_exposure_exposure_status.get`): 返回真实外发回执数量与自动推送状态；没有真实回执时如实报 0，不推导抓取或收录
