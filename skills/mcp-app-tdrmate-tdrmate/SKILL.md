# app.tdrmate/tdrmate

Tokyo Disney Resort data for AI: wait times, show schedules, menus, products, hotel prices.

Hosted MCP server `https://tdrmate.app/mcp`, listed in the official MCP registry as `app.tdrmate/tdrmate`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **施設一覧** (`travel.tdrmate_list_facilities.get`): 公式の施設マスタに載っている施設の軽量な一覧。現在のステータスと待ち時間は含まない（それらは get_conditions）。マスタに無い施設は現れない。レストランでは service_type と mobile_order が付き、レストラン詳細が未登録の店では mobile_order は null。mobile_order を指定するとレストランだけが対象になる。
- **現在のコンディション取得** (`travel.tdrmate_get_conditions.get`): 施設の現在の運営ステータスとスタンバイ待ち時間（分）。状態が記録されていない施設は status "unknown"、待ち時間なしで返る。status と待ち時間は最後に変化した時点の値で、有効期限はない。マスタに無い facility_id はエラーにならず結果から欠ける。今日が施設に日付ノートの紐づく日の場合、その施設には notes（その日専用のノート）が付く。公式ページのリード文に一時的な告知が掲載中の施設には notice が付く（ページの告知そのもので、ノートとは別物。ページから消えれば消える）。
- **混雑の見通し取得** (`travel.tdrmate_get_forecast.get`): 日ごとの混み具合の見通しを当日から最大120日先まで返す。各日に index（全体の混み具合。大きいほど混む）と level（1〜5）が付く。今日については施設ごとの見通しも today に入る: hourly は時間ごとの値で、過ぎた時間は実績（is_actual）、残りは開園前の時点で作った見通しを当日の実績で調整したもの。points は5分刻みで 50%・80%・90% の範囲付き。見通しのない日は days に現れない。施設によっては line_cut（その日の受付が終わる時刻。見込みは estimated、終了済みは actual）が付く。
- **チケット価格ラダー取得** (`travel.tdrmate_get_ticket_price_ladders.get`): 大人1デーパスポートの価格ラダー（価格帯と改定履歴）。日付なしでは全レジーム、日付ありではその日（入園日基準）に有効なレジームのみを返す。最初のレジーム（2020-04-01）より前は空。対象は大人1デーパスポートのみ。
- **予約の受付窓取得** (`travel.tdrmate_get_reservation_windows.get`): 予約の受付窓を公式ルールから計算して返す。引数は予約日（reservation_date）と利用日（use_date）のどちらか一方だけを指定し、両方指定するとエラーになる。予約日では、その日に予約する場合に取れる利用日の範囲（use_date）と、その後に次に開く窓（next）をサービスごとに返す。予約日はその1日を通して評価し、省略すると今日になる。利用日では、その日を利用日の範囲に含むサービスだけを、範囲は絞らずに返す。対象はプライオリティ・シーティング（パーク内／ディズニーホテル内）、ショーレストラン、ディズニーホテルの客室のみ予約、パークチケット、ボン・ヴォヤージュの来店予約。開始日は「◯ヶ月前の同日」が原則で、同日がない月は翌月1日からとして全サービスで統一している（客室のみ予約とパークチケットは公式にその規則が明記されている）。ボン・ヴォヤージュは来店予約が必要な日が告知で決まるため、判明している要予約の期間はあわせて示す。返すのは受付期間の計算のみで、空きの有無ではない。バケーションパッケージはプランごとに販売期間が告知されるため対象外。
