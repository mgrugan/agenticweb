# com.arcanika/tarot

Значения карт Таро и Ленормана, расчёты Матрицы судьбы и Квадрата Пифагора.

Hosted MCP server `https://arcanika.com/mcp`, listed in the official MCP registry as `com.arcanika/tarot`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Продукты Arcanika** (`tools.tarot_list_products.get`): Обзор всех продуктов Arcanika: Таро (карты и расклады), колоды, Матрица судьбы и её сферы, развёрнутые разборы, Квадрат Пифагора, толкование снов, карта дня, обучение. Показывает, что открыто бесплатно, а что платное и сколько стоит.
- **Колоды и оракулы** (`tools.tarot_list_decks.get`): Колоды Arcanika: Таро и оракулы, с адресами страниц. У каждой колоды свои значения карт.
- **Каталог раскладов** (`tools.tarot_list_spreads.get`): Каталог раскладов Таро: название, сколько карт, о чём расклад и адрес страницы. Разбор позиций и толкование выпавших карт — платная часть, здесь их нет.
- **Ссылка на расклад** (`tools.tarot_start_reading.get`): Ссылка на интерактивный расклад Таро на сайте Arcanika: карты тянутся и толкуются в продукте. Инструмент НЕ возвращает толкование — разбор расклада это платная часть сервиса; он возвращает адрес, по которому человек сделает расклад сам.
