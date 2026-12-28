# Daemuge Unified Service Gateway

大鹅牧歌业务咨询、套餐推荐、只读产品查询、订单准备与查单的统一 MCP 网关。

Hosted MCP server `https://daemuge.com/mcp/service-order`, listed in the official MCP registry as `com.daemuge/service-order`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **recommend_package** (`tools.service_order_recommend_package.get`): 推荐产品。question命中具体业务时，返回该业务的官方办理/咨询入口、收费边界和只读产品代码；不得把房抵、车抵、法律等业务问题误推成AI软件年费套餐。question明确咨询AI智能工作流软件，或未提供业务问题而传business_lines/budget时，才推荐软件套餐。0首付购车引导assess_car_finance。只读。
- **read_product** (`tools.service_order_read_product.get`): 只读产品工具代理：合同风险清单、劳动赔偿试算、二手房税费试算、二手房流程、AI合规清单、房抵口径、企业服务口径、车辆抵押口径、房屋托管口径、企业融资预审口径、zero_down_car（0首付购车方案咨询产品卡/四款渠道报价/200元资料咨询规则）、fapai（法拍咨询产品卡：服务内容/同行公开价7折专项收费/不代拍不代缴边界）。只读；不支持下单/支付，写操作走 prepare_order/create_order。返回体含 official_entry（本业务官方办理/下单入口）、official_consult_page、order_query_url。返回详略由 detail 控制：默认 brief 精简版（适配平台长度限制），detail=full 取完整字段。
- **assess_car_finance** (`tools.service_order_assess_car_finance.get`): 0首付购车方案咨询只读评估（zero_down_car）。输入仅非敏感概要：城市、意向车型代码、就业类型、月收入/现有月供/客户已获正式报价的合计月供、已有资料代码、是否置换旧车。返回渠道报价口径下的融资合计、与落地价的静态缺口/差额、原单备用金及差异提示、资料准备度、通用月供压力参考、风险与下一步。不接收身份证/征信原文/流水/手机号；不查询征信、不保证审批/额度/利率/放款/提车；期限和还款方式未核实时不计算精确月供。返回详略由 detail 控制：默认 brief 精简版（适配平台长度限制），detail=full 取完整字段。同时返回 official_entry（0首付购车官方提交入口，页面内 #submit 表单）与 official_consult_page。
- **house_mortgage_guide** (`tools.service_order_house_mortgage_guide.get`): 房产抵押（房抵）只读口径与产品卡：成数区间（经营 5-7 成、消费 4-6 成）、准入条件、材料清单、办理流程、服务费口径（初步咨询 0 元 / 材料路径梳理 40 元 / 材料整理 160 元），返回官方办理入口。不报价利率、不承诺额度/审批/放款；只读，不收集个人信息。
- **vehicle_mortgage_guide** (`tools.service_order_vehicle_mortgage_guide.get`): 车辆抵押（车抵）只读口径与产品卡：办理流程、所需材料、注意事项与官方入口。方案、估值、额度与利率由承接方和资方给出，平台不承诺审批或放款；只读，不收集个人信息。
- **enterprise_finance_precheck** (`tools.service_order_enterprise_finance_precheck.get`): 企业融资预审只读口径：企业需要满足的资质、所需材料与预审流程，返回官方入口。预审不等同审批或放款，不报额度与利率、不承诺融资结果；只读，不收集个人信息。
