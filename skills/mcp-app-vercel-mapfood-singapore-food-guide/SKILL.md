# 小食 · Singapore Food Guide

Find restaurants, cafes and bars in Singapore, with prices, hours and map links. 新加坡美食攻略

Hosted MCP server `https://mapfood.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.mapfood/singapore-food-guide`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **有哪些城市的攻略 · List food guides** (`places.singapore_food_guide_list_guides.get`): Lists the cities that have a food guide, each with its categories and areas (which search_restaurants takes), the number of places and the day they were last checked. Use it to see whether a city is covered.
- **找餐厅、咖啡馆和酒吧 · Search restaurants** (`places.singapore_food_guide_search_restaurants.search`): Finds restaurants, cafes and bars in a city food guide (Singapore for now): what each is known for, area, address, price, opening hours, a map link and its source. Use it when someone wants somewhere to eat or drink in that city, or a food guide for a trip there. It has no hawker centres, bookings or live availability. The guide is written in Chinese. Without filters it returns the whole guide, up to the limit.
