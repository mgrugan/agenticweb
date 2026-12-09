# 中国 AI 合规与备案（条文级自查）

生成式AI备案、AI生成内容标识、深度合成、算法备案：条文级问答 + 按条号取法规原文 + 应办清单（中文）

Hosted MCP server `https://savantcat.cn/mcp-compliance`, listed in the official MCP registry as `cn.savantcat/ai-compliance`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_topics** (`tools.ai_compliance_list_topics.get`): 列出全部合规条目的标题清单。 Args: cluster: 可选，按集群过滤。可选值 genai-interim(生成式AI暂行办法) / ai-content-label(AI生成合成内容标识) / deep-synthesis(深度合成) / algo-recommendation(算法推荐与备案) / filing-practice(备案实操)
- **search_compliance** (`tools.ai_compliance_search_compliance.search`): 按关键词检索中国 AI 合规条目，返回最相关的若干条（含结论与条文依据）。 Args: query: 检索词，如「AI 客服 备案」「AI 生成内容 标注」「训练数据 合法来源」「大数据杀熟」 top_k: 返回条数，默认 5
- **self_check** (`tools.ai_compliance_self_check.get`): 按场景出合规自查清单：把命中条目的「落地动作」汇总成可勾选待办，并列出条文依据。 Args: scope: 场景或关键词，如「AI 客服」「营销文案 标注」「小程序 上架」「全量」； 留空则返回全量自查清单
- **filing_route** (`tools.ai_compliance_filing_route.get`): 判断一项 AI 服务要办哪些手续（备案/安全评估/标识），逐条给出法规依据。 Args: public_facing: 是否面向中国境内公众提供服务（仅内部使用请传 false） generates_content: 是否能生成文本/图片/音频/视频等内容 edits_face_or_voice: 是否提供人脸、人声等生物识别信息编辑功能（换脸、AI 配音、数字人） only_internal_use: 是否仅企业内部使用、不对外提供
- **regulation_info** (`tools.ai_compliance_regulation_info.get`): 获取收录法规清单（名称、发布/施行日期、条数、官方原文链接、核心要求）。
