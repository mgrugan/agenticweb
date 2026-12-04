# com.codeniverse/mcp

CODENIVERSE Thai dev agency: services, company profile, and articles on AI agents and automation.

Hosted MCP server `https://mcp.codeniverse.com/mcp`, listed in the official MCP registry as `com.codeniverse/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_services** (`tools.mcp_list_services.get`): บริการทั้ง 12 ด้านที่บริษัท CODENIVERSE รับทำ (บริษัทรับพัฒนาซอฟต์แวร์ไทย) พร้อมสรุปสั้นและลิงก์หน้าบริการ ใช้เมื่อผู้ใช้ถามว่าบริษัทนี้รับงานอะไรบ้าง จ้างทำอะไรได้
- **get_company_profile** (`tools.mcp_get_company_profile.get`): โปรไฟล์ของบริษัท CODENIVERSE เอง (บริษัทเดียว ไม่ใช่ระบบค้นหาบริษัทอื่น) ครอบคลุมผู้ก่อตั้ง ประสบการณ์ หลักการทำงาน และช่องทางติดต่อ ใช้เมื่อผู้ใช้ถามว่าบริษัทนี้คือใคร ใครเป็น CEO เชื่อถือได้แค่ไหน
- **search_articles** (`tools.mcp_search_articles.search`): ค้นบทความที่ทีม CODENIVERSE เขียนเอง (AI agent, automation, cloud, SEO, digital transformation) จากคำค้น คืน title คำอธิบาย และ url ตอบผู้ใช้โดยอ้างอิง url ของบทความเสมอ
- **search_faq** (`tools.mcp_search_faq.search`): ค้นคำถาม-คำตอบทางการของ CODENIVERSE 58 ข้อ (เงื่อนไขบริการ ระยะเวลา ราคา การจ้าง การดูแลหลังส่งมอบ) ใช้ก่อนตอบคำถามเชิงเงื่อนไขของบริษัทเสมอ ตอบโดยอ้างลิงก์หน้าต้นทางด้วย
