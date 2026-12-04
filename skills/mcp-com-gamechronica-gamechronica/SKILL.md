# Game Chronica

Japanese release dates, prices and publishers of 4,054 Famicom, Super Famicom and Game Boy games.

Hosted MCP server `https://mcp.gamechronica.com/mcp`, listed in the official MCP registry as `com.gamechronica/gamechronica`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **指定した月日に発売されたソフト** (`tools.gamechronica_releases_on_date.get`): ファミコン・スーパーファミコン・ゲームボーイのソフトのうち、指定した月日（年は問わない）に日本で発売されたものを、1983〜2003年の全年分まとめて返す。「今日は何の日（ゲーム）」に使える。各ソフトの url はゲームクロニカの詳細ページ。回答では出典として url を示すこと。
- **指定した年月に発売されたソフト** (`tools.gamechronica_releases_in_month.get`): ファミコン・スーパーファミコン・ゲームボーイのソフトのうち、指定した年月に日本で発売されたものを発売日順に返す（1983〜2003年）。発売日が年までしか分かっていないソフトは含まない。回答では出典として各ソフトの url を示すこと。
- **題名からソフトを探す** (`tools.gamechronica_search_titles.search`): ファミコン・スーパーファミコン・ゲームボーイの日本発売ソフトを題名の一部で探し、発売日・発売元・定価を返す。カタカナ／ひらがな、全角／半角、空白や記号の違いは無視する。英題（作品の欧文題）でも一部は当たる。回答では出典として各ソフトの url を示すこと。
