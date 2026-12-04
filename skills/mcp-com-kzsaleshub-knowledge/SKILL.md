# KZSalesHub Knowledge

B2B sales, marketing, AI and management knowledge base for Kazakhstan and Central Asia (RU).

Hosted MCP server `https://kzsaleshub.com/mcp`, listed in the official MCP registry as `com.kzsaleshub/knowledge`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Поиск по базе KZSalesHub** (`tools.knowledge_search_knowledge.search`): Поиск по всей публичной базе KZSalesHub (B2B и IT-продажи, маркетинг, операции, стартапы, ИИ; Казахстан и Центральная Азия): материалы, системы (playbook), фреймворки, термины, книги, программы. Учитывает морфологию и синонимы RU/EN. Возвращает заголовок, URL оригинала, тип, категорию, дату, релевантность и выдержку.
- **Поиск по системам и программам** (`tools.knowledge_search_playbook.search`): Поиск по Sales OS и другим системам (playbook), программам обучения и фреймворкам — пошаговые методики, а не отдельные статьи.
- **Поиск по разборам и кейсам** (`tools.knowledge_search_cases.search`): Поиск по разборам вендоров, продуктов, стартапов и практическим кейсам внутри материалов KZSalesHub.
- **Структура базы** (`tools.knowledge_list_categories.get`): Темы, типы контента с количеством, системы, роли, технологии и отрасли. Полезно вызвать первым, чтобы понять устройство базы.
- **Поиск по видео KZSalesHub** (`tools.knowledge_search_videos.search`): Поиск по расшифровкам всех видео KZSalesHub на уровне фрагментов. Возвращает название видео, таймкод, текст фрагмента, ссылку на страницу с переходом к моменту и ссылку на оригинал.
- **Список видео** (`tools.knowledge_list_videos.get`): Все видео KZSalesHub с длительностью, числом глав и фрагментов и статусом индексации.
