# Feeling Search — Art Style Reference & Prompt Encyclopedia

One sentence in, the best-matching visual style out: art reference chart and prompt encyclopedia.

Hosted MCP server `https://xiximm.cloud/mcp`, listed in the official MCP registry as `cloud.xiximm/feeling-search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **把一句描述解析成词与风格** (`search.feeling_search_word_analyze.get`): 把一句中文/英文口语描述解析成感受词与视觉风格。默认纯本地词典（免费、不联网）；本地一个词都没命中且允许时，才上云。返回 score 是相对值不是概率，styles[].matched 是可以直接引用给用户看的命中词。
- **枚举感受词或视觉风格** (`search.feeling_search_word_list.get`): 列出全部感受词（带共享度）或视觉风格（带定义与词集规模）。调 analyze 之前先拉一次可避免名字拼错。
- **查看词表版本与云端额度状态** (`search.feeling_search_word_status.get`): 返回词表版本、规模（词/风格/变种/挂靠率）以及是否配置了云端额度。
