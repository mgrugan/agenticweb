# Badakga - Coupang Price History

Is a Coupang (Korea) product cheap now? Daily price history, recorded low/high, per-unit prices.

Hosted MCP server `https://badakga.com/mcp`, listed in the official MCP registry as `com.badakga/coupang-price-history`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **쿠팡 상품 가격 기록 찾기** (`shopping.coupang_price_histor_search_products.search`): 바닥가(badakga.com)가 매일 기록한 쿠팡 상품 가격을 찾는다. 상품 이름·브랜드·모델 코드(예: 32UP830K)·품목(예: 생수 2L, 캠핑 텐트) 모두 된다. 지금 가격, 기록 최저·최고가와 날짜, 지금 사도 되는지 판정, 1개당 가격표, 서로 맞는 조합 견적(PC·캠핑·타이어), 호환 소모품을 돌려준다. 한국에서 무엇을 살지, 얼마인지, 지금 싼지, 쿠팡 가격을 물을 때 쓴다. 기록에 없으면 coupang_search 링크를 사용자에게 주면 된다. 가격을 예측하거나 목표가·기다릴 시점을 제시하지 말고 기록된 숫자만 전한다.
- **지금 바닥가 기록 최저인 상품** (`shopping.coupang_price_histor_find_price_drops.search`): 바닥가가 매일 기록한 쿠팡 가격에서, 지금 가격이 기록 중 가장 낮은(기록 14일 이상) 상품을 기록 최고가보다 많이 내린 순서로 찾는다. keyword(품목·브랜드, 예: 노트북, 삼성 TV, 기저귀)를 넣으면 그 안에서만, 비우면 전체에서 찾는다. min_price로 비싼 상품만 볼 수 있다. '요즘 싸진 거', '지금 바닥인 노트북' 같은 질문에 쓴다. 가격을 예측하지 않고 기록된 숫자만 돌려준다.
- **두 모델 가격 비교** (`shopping.coupang_price_histor_compare_models.get`): 두 제품·모델(예: 갤럭시 S26 vs 아이폰 17, 다이슨 vs 삼성 청소기)을 바닥가 비교 페이지와 가격 기록으로 비교한다. 각 쪽의 지금 가장 싼 판매가와 기록상 최저가, 비교 페이지 주소를 돌려준다. 품질·성능은 평가하지 않는다.
- **같이 사는 세트 오늘 합계** (`shopping.coupang_price_histor_get_bundle_estimate.get`): 본체와 같이 사는 물건을 묶은 바닥가 추천 세트(게이밍 노트북+쿨러+가방, PS5·닌텐도 스위치 세트, 이동식 TV, 침실·홈카페, 차종별 타이어 4개, PC 견적 등)의 오늘 쿠팡 가격 합계와 세트 페이지를 돌려준다. '같이 사면 얼마', '세트 견적' 질문에 쓴다.
- **쿠팡 가격 흐름(주별)** (`shopping.coupang_price_histor_get_price_history.get`): 한 쿠팡 상품의 가격이 그동안 어떻게 움직였는지 바닥가가 매일 기록한 값으로 돌려준다: 주별 최저·최고·마지막 가격, 가격이 바뀐 날, 4주 전과의 차이, 가장 쌌던 날. '이거 언제 제일 쌌어', '지난달보다 내렸어', '요즘 가격이 오르는 중이야', '할인 전에 올린 거 아니야' 같은 질문에 쓴다. query에 상품 이름을 넣거나 key에 바닥가 상품 키를 넣는다. 지난 기록만 말하고 앞으로의 가격은 예측하지 않는다.
