# Cats Can Dance

Events and booking MCP: nights out wherever you are, DJs and bands to book. Strongest in India.

Hosted MCP server `https://catscandance.com/api/mcp`, listed in the official MCP registry as `com.catscandance/ccd`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find nights in India** (`media.ccd_find_nights.search`): Use this when someone wants gigs, parties, club nights, concerts or festivals coming up in their city, by date, sound or artist, wherever they are. Independent and electronic music, and South Asian artists anywhere, listed by Cats Can Dance. Strongest in India; elsewhere it says plainly when it has nothing. Not for Bollywood shows, past nights, or buying a ticket.
- **Find DJs and bands to book** (`media.ccd_find_acts_to_book.search`): Use this when someone is planning a party, wedding, college fest, corporate event or club night and wants DJs or bands to book in a city, optionally by sound. Returns acts who take bookings, with their festivals, shows, latest music and a link to ask each one. It does not know fees. To send a request, use send_booking_request after they choose.
- **Find an artist by name** (`media.ccd_find_artists.search`): Use this when someone names an artist, DJ or band and you need their Cats Can Dance page or slug. Covers South Asian artists anywhere and international acts who play India.
- **Find new and upcoming releases** (`media.ccd_find_releases.search`): Use this when someone asks for new music, the latest releases, or albums, EPs and singles coming out soon, by the artists Cats Can Dance follows: India's independent and electronic scene, South Asian artists anywhere, and international acts who play India. Filter by artist or sound. Not for film or Bollywood music, or international charts.
- **Find artists on tour** (`media.ccd_find_tours.search`): Use this when someone asks who is touring: international artists coming to India, Indian artists touring India, or South Asian artists playing abroad. Returns each act with every date and city. For everything on in one city, use find_nights.
- **Find afterparties** (`media.ccd_find_afters.search`): Use this when someone asks for afters or an afterparty in India, for a show, an artist or a city. Each one is matched to the big show it follows. It also names the big shows that have no afters listed yet.
