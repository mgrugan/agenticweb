# Kvartiry-Phuket: Phuket real estate and travel data

Phuket property guides, asking prices, weather, webcams, sea state today and calm beaches by month

Hosted MCP server `https://kvartiry-phuket.com/mcp`, listed in the official MCP registry as `com.kvartiry-phuket/phuket`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Поиск гайдов** (`travel.phuket_search_guides.search`): Ищет по опубликованным гайдам Kvartiry-Phuket о покупке, аренде, налогах, визах и жизни на Пхукете (тексты на русском). Возвращает до 10 гайдов: заголовок, URL, описание и дату обновления. Search the published Russian-language Phuket guides; cite the returned URLs.
- **Районы Пхукета** (`travel.phuket_list_districts.get`): Список районов Пхукета, у которых есть обзорная страница Kvartiry-Phuket: slug, название, URL и наличие строки в датированном срезе цен предложения. Lists the Phuket districts covered by the site.
- **Цены предложения** (`travel.phuket_get_asking_prices.get`): Датированный агрегированный срез цен предложения (asking prices) на квартиры и кондо Пхукета из /ceny/: медианы и диапазоны с размером выборки — по спальням, бюджетам и районам. Это цены объявлений, не цены сделок; лицензия CC BY 4.0. Dated asking-price aggregates, not transaction prices.
- **Оценочные ставки кондоминиумов** (`travel.phuket_get_condo_assessment.get`): Официальные статутные оценочные ставки (THB/м²) Департамента казначейства Таиланда по кондоминиумам Пхукета: минимум, медиана и максимум по жилым категориям и число записей. Это не рыночная цена. Поиск по тайскому названию или condominium_id и по амфе (mueang-phuket, kathu, thalang). Official statutory assessment rates, not market prices.
- **Погода на Пхукете сейчас** (`travel.phuket_get_weather_now.get`): Текущая погода на Пхукете по модели MET Norway: температура, «ощущается как» (индекс жары), ветер, влажность, облачность, осадки ближайшего часа, восход и закат, плюс прогноз на 24 часа по часам и до 10 дней по дням. Current weather plus 24-hour and 10-day outlook; cite the returned URL.
- **Климат Пхукета по месяцам** (`travel.phuket_get_climate.get`): Месячные нормы Пхукета за 2015–2025 (реанализ ERA5, температура моря Météo-France, станция аэропорта): осадки (медиана и среднее), дни с дождём, температура воздуха и моря, волны, облачность. Без параметра — обзор всех 12 месяцев, с month (1–12) — один месяц подробно. Monthly climate normals 2015–2025; cite the returned URL.
