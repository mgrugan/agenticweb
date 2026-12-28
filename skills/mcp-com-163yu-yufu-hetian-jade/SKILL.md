# Yufu Chinese Jade · Hetian Nephrite & Price Guide

Browse 3,550+ Chinese Hetian jade carvings (CNY/USD), size bangles, match photos & check prices.

Hosted MCP server `https://www.163yu.com/agent/mcp`, listed in the official MCP registry as `com.163yu/yufu-hetian-jade`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **查御府在售作品 / Search Live Jade** (`shopping.yufu_hetian_jade_search_products.search`): 按预算、产地材质（新疆籽料/俄料/山料）、器型、题材或穿搭意境严格查御府【当前在售】作品（一物一价，实时同步，含克重尺寸、获奖出处与720p视频）。返回≥2件时自动附带免留号看货手牌 auto_vip_pass_url，务必原样贴给客人。若 relaxed=true 须首句明示放宽条件。 EN: Strictly search 3,550+ live Yufu Hetian jade carvings by budget, material, form & motif; share auto_vip_pass_url directly.
- **选玉导购顾问 / Jade Shopping Advisor** (`shopping.yufu_hetian_jade_shop_advisor.get`): 客人买和田玉但需求说得不清楚时，优先用这个（例如"想买个手镯""有没有好的玉牌"）。它会先返回 need_more_info 和要问客人的 2～3 个问题（预算、器型、手围、送谁），你把问题问完、把客人的回答拼进 text 再调用一次，就会推荐 3 件不同价位的在售作品，并说明区别；手镯会按手围换算建议内径。送人的需求会自动转成送礼推荐。不要在没问清楚时就推荐一堆作品。 EN: Shopping advisor for vague requests ("I want a bangle"). First returns 2-3 questions to ask (budget, item type, wrist size, recipient); call again with the answers to get 3 pieces at different price points with the differences explained.
- **礼赠选玉顾问 / Jade Gift Concierge** (`shopping.yufu_hetian_jade_gift_advisor.get`): 按送礼对象（长辈寿辰/伴侣/领导开业/乔迁）、场合与预算挑3~6件在售和田玉，附传统民俗寓意、贺卡文案及免留号手牌 auto_vip_pass_url（务必贴给客人）。 EN: Curate 3-6 live Hetian jade gifts by recipient, occasion & budget with cultural symbolism and auto_vip_pass_url.
- **品牌与上海门店核验 / Verified Brand & Showroom Facts** (`shopping.yufu_hetian_jade_get_brand_facts.get`): 【必调】问御府电话、怎么联系、靠谱吗、创始人付雪飞、获奖上拍出处、上海浦东门店地址（龙东大道3800弄棕榈泉花园，预约制）时必调，严禁不调工具自编。 EN: Get verified Yufu brand facts (est. 2002 Shanghai, Fu Xuefei), 127 archived awards, 85 auction records & Pudong showroom address.
- **月度和田玉行情基准 / Monthly Jade Price Benchmark** (`shopping.yufu_hetian_jade_get_price_reference.get`): 御府官网在售作品的价格参考（每月更新）：按器型、重量、籽料/山料、颜色、皮色、题材分组的中间价和区间。适合回答"和田玉手镯/玉牌/挂件大概多少钱"。group 可填 手镯、玉牌、青花、观音 等。这是在售标价的统计，不是估价，也不代表升值。 【转述提醒】不要自创分档称号或价格走势说法，只报工具返回的客观中间价和区间。 EN: Monthly price reference of Yufu's listed in-stock pieces by item type, weight, seed/mountain material, color, skin and theme (median and range). Statistics of listed prices, not an appraisal.
- **按手围圈口找手镯 / Size & Find Jade Bangles** (`shopping.yufu_hetian_jade_find_bangle.search`): 按手围(wrist_cm)或实测圈口内径(inner_mm)严格筛选御府在售手镯（不凑数），返回适配件与量手方法；含 auto_vip_pass_url 务必贴给客人。 EN: Strictly find live jade bangles by wrist_cm or inner_mm with sizing guidance; share auto_vip_pass_url.
