# AI Song Station

Search Japanese AI music YouTube channels; get popular/latest songs and new releases. No auth.

Hosted MCP server `https://ai-song-station.com/api/mcp/`, listed in the official MCP registry as `com.ai-song-station/ai-song-station`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_channels** (`media.ai_song_station_search_channels.search`): 日本語AI音楽のYouTubeチャンネルを検索する。AI Song Station掲載中の公開チャンネル（登録者1,000人以上、生成AIによるオリジナル曲）から、キーワード（名前・紹介文・曲名に照合、全語AND）と最低登録者数で絞り込み、人気曲・最新曲・AI音楽ラジオのリンクを返す。データは定期的に更新されます。
- **list_songs** (`media.ai_song_station_list_songs.get`): 掲載チャンネルの最新曲を公開日の新しい順に一覧する。1チャンネルにつき最新曲1曲のみ。sinceを指定するとそれ以降に公開されたものだけを返すため、新着曲の差分巡回に使える。データは定期的に更新されます。
- **list_channels** (`media.ai_song_station_list_channels.get`): 掲載チャンネルをAI Song Stationへの登録日の新しい順に一覧する。sinceを指定するとそれ以降に登録されたものだけを返すため、新規掲載の差分巡回に使える。
