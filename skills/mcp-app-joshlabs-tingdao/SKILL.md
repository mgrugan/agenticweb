# TingDao

Chinese Christian sermon catalog, Scripture-indexed transcripts, quotes & study notes via MCP.

Hosted MCP server `https://tingdao-sync.joshlabs.app/mcp`, listed in the official MCP registry as `app.joshlabs/tingdao`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_system_manifest** (`shopping.tingdao_get_system_manifest.get`): 返回听到（Tingdao）轻量能力域索引、URL直达协议与安全边界（<250 Token）。先调此工具再按需展开域工具。
- **expand_domain_tools** (`shopping.tingdao_expand_domain_tools.get`): 按需展开指定能力域（catalog | transcript | study | community | proposals）的完整工具参数 Schema。
- **browse_catalog** (`shopping.tingdao_browse_catalog.get`): 浏览全站书卷/专辑、讲员列表、高频主题标签或专题查经读物（只读）。
- **search_sermons** (`shopping.tingdao_search_sermons.search`): 按关键词、书卷名或讲员检索听到讲道目录，返回真实短链、音频直链与文字稿可用标识（只读）。
- **search_transcript_quotes** (`shopping.tingdao_search_transcript_quotes.search`): 跨多篇讲道文字稿精准检索讲道原话，返回命中原句与时间戳直达链接（只读）。建议配合 book 或 speaker 缩小范围。
