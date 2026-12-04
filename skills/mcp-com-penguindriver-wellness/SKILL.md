# 數位健康與遠距醫療指南

數位健康與遠距醫療指南：視訊看診、心情自評與睡眠放鬆。台灣繁體中文 MCP 工具。

Hosted MCP server `https://wellness.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/wellness`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **台灣通訊診察** (`tools.wellness_check_telehealth_eligibility.get`): 台灣通訊診察（視訊、電話看診）資格：113-07-01 起 11 種特殊情形、可否開處方、流程。situation 可用：remote(山地、離島、偏僻地區)、acute_post(急性後期照護)、chronic_plan(慢性病照護計畫收案病人)、ltc(長期照顧服務對象)、family_doc(家庭醫師收治照護)、home_care(居家醫療照護)、terminal(疾病末期照護)、mobility(行動不便照護)、prison(矯正機關收容照護)、disaster(災害、傳染病或其他重大變故照護)、intl(國際醫療照護)；不填則列出全部。
- **依 90 分鐘睡眠週期計算建議就寢或起床時間** (`tools.wellness_calc_sleep_times.get`): 依 90 分鐘睡眠週期計算建議就寢或起床時間，附各年齡建議睡眠時數。
- **呼吸放鬆方法** (`tools.wellness_breathing_exercises.get`): 呼吸放鬆方法：方塊呼吸、4-7-8、共振呼吸、生理嘆息的節奏與適用時機。
- **兒童螢幕時間建議** (`tools.wellness_digital_wellness_guide.get`): 兒童螢幕時間建議（WHO）、減少手機使用方法、健康與心理諮商 App 隱私檢查清單。
- **台灣心理危機求助專線** (`tools.wellness_crisis_lines.get`): 台灣心理危機求助專線：1925 安心專線、1995 生命線、1980 張老師、119。
