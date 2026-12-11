#!/usr/bin/env python3
"""
Builds a list of organisations and their own websites from the Overture Maps places data
(https://overturemaps.org, places theme: CDLA Permissive 2.0, Apache 2.0 and CC0 sources; no OpenStreetMap data).

Kept: places that are open, have a name, a confidence of at least --confidence, and a website that is the
front page of a domain of their own (not a page on a social network, marketplace, booking or site-builder host).
One row per domain. Left out: domains already checked or already in the library (--known files), and adult,
gambling, cannabis, tobacco and weapons businesses.

Output (gzip, tab separated, the same columns as the other lists): category, domain, name, place.
Usage: overture-places.py --release 2026-11-18.0 --out list.tsv.gz [--confidence 0.9] [--files N] [--known file ...]
"""
import argparse, glob, gzip, json, re, sys, urllib.request
import duckdb

ap = argparse.ArgumentParser()
ap.add_argument("--release", required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--confidence", type=float, default=0.9)
ap.add_argument("--files", type=int, default=0, help="only the first N data files (for a trial)")
ap.add_argument("--known", nargs="*", default=[])
a = ap.parse_args()
if not re.fullmatch(r"\d{4}-\d\d-\d\d\.\d+", a.release):
    sys.exit("bad release")

HOSTED = re.compile(
    r"(^|\.)(facebook|fb|twitter|x|instagram|linkedin|youtube|youtu|google|tiktok|pinterest|wixsite|wix|weebly|wordpress|blogspot|blogger|tumblr|"
    r"godaddysites|squarespace|webs|jimdo(free|site)?|yolasite|justgiving|gofundme|linktr|eventbrite|btck|business\.site|myshopify|shopify|github|bit|"
    r"tinyurl|carrd|strikingly|site123|webnode|mystrikingly|churchsuite|achurchnearyou|pitchero|teamapp|spanglefish|btinternet|yahoo|hotmail|gmail|"
    r"outlook|aol|icloud|virginmedia|sky|talktalk|bigpond|gov|azurewebsites|herokuapp|netlify|vercel|pages|web|firebaseapp|appspot|cloudfront|"
    r"amazonaws|booking|tripadvisor|yelp|opentable|doordash|ubereats|grubhub|square|glossgenius|vagaro|schedulicity|calendly|etsy|amazon|ebay|airbnb|"
    r"booksy|fresha|toasttab|clover|mindbodyonline|whatsapp|wa|telegram|t|line|vk|ok|weibo|snapchat|threads|yellowpages|foursquare|zomato|"
    r"ueniweb|ueni|placeweb|negocio|site|sites|page|mystore|ecwid|bigcartel|wixstudio|framer|webflow|notion|bio|linkin|beacons|taplink|msha\.ke|"
    r"homesnap|zillow|realtor|remax|kw|coldwellbanker|century21|statefarm|allstate|farmersagent|edwardjones|ameripriseadvisors)\.[a-z.]{2,}$"
)
UNWANTED = re.compile(r"porn|xxx|brothel|escort|erotic|erotisch|fetish|hentai|strip ?club|casino|betting|poker|gambl|cannabis|marijuana|dispensar|sexarbeit|sexshop|sex ?toy|adult|tobacco|vape|vapor|hookah|firearm|gun_|gun shop|weapon|ammunition|liquor|payday|pawn|bail_bond|psychic|astrolog", re.I)
CATEGORY = {
    "services_and_business": "business", "shopping": "business", "lifestyle_services": "business", "food_and_drink": "places", "lodging": "places",
    "travel_and_transportation": "places", "sports_and_recreation": "places", "cultural_and_historic": "places", "arts_and_entertainment": "places",
    "health_care": "health", "education": "education", "community_and_government": "social",
}
GOVERNMENT = re.compile(r"government|city_hall|town_hall|municipal|public_service|courthouse|embassy|police|fire_department|post_office|public_utility|library")
FINANCE = re.compile(r"bank|credit_union|financial|insurance|accountant|tax_service|investment")
MEDIA = re.compile(r"newspaper|radio_station|television|media_|publisher|magazine|broadcast")

known = set()
for pattern in a.known:
    for f in glob.glob(pattern):
        if f.endswith(".gz"):
            for line in gzip.open(f, "rt", encoding="utf8", errors="replace"):
                p = line.split("\t")
                if len(p) > 1:
                    known.add(p[1].strip().lower().removeprefix("www."))
        elif f.endswith(".jsonl"):
            for line in open(f, encoding="utf8"):
                try:
                    known.add(re.sub(r"^https?://(www\.)?", "", json.loads(line)["o"]).split("/")[0])
                except Exception:
                    pass
        elif f.endswith(".json"):
            for e in json.load(open(f, encoding="utf8")).get("skills", []):
                for u in (e.get("homepage"), e.get("apiBase")):
                    if u:
                        known.add(re.sub(r"^https?://(www\.)?", "", u).split("/")[0])
        elif f.endswith(".tsv"):
            for line in open(f, encoding="utf8", errors="replace"):
                p = line.split("\t")
                if len(p) > 1:
                    known.add(p[1].strip().lower().removeprefix("www."))
print(f"{len(known)} domains already checked or in the library", file=sys.stderr)

con = duckdb.connect()
con.execute("install httpfs; load httpfs; set http_timeout=600000; set enable_progress_bar=false;")
# The data files are public; they are listed and read over plain HTTPS, so no cloud account is involved.
BUCKET = "https://overturemaps-us-west-2.s3.amazonaws.com"
listing = urllib.request.urlopen(f"{BUCKET}/?list-type=2&max-keys=1000&prefix=release/{a.release}/theme=places/type=place/", timeout=60).read().decode()
files = sorted(f"{BUCKET}/{k}" for k in re.findall(r"<Key>([^<]+\.parquet)</Key>", listing))
if not files:
    sys.exit(f"no places data found for release {a.release}")
if a.files:
    files = files[: a.files]
print(f"{len(files)} data files", file=sys.stderr)
con.execute(
    r"""
    create table place as
    select trim(regexp_replace(names.primary, '\s+', ' ', 'g')) as name,
           regexp_extract(lower(websites[1]), '^https?://(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?::443)?/?(?:[?#].*)?$', 1) as dom,
           coalesce(taxonomy.hierarchy[1], '') as l0, coalesce(taxonomy.primary, '') || ' ' || coalesce(basic_category, '') as kind,
           coalesce(addresses[1].country, '') as cc, coalesce(addresses[1].locality, '') as loc
    from read_parquet(?)
    where websites is not null and confidence >= ? and coalesce(operating_status, 'open') = 'open' and names.primary is not null
    """,
    [files, a.confidence],
)
rows = con.execute(
    """
    select dom, mode(name), mode(l0), mode(kind), count(*), count(distinct cc), any_value(cc), any_value(loc), count(distinct lower(name))
    from place where dom <> '' and length(dom) <= 60 group by dom order by dom
    """
).fetchall()
print(f"{len(rows)} distinct own-domain websites", file=sys.stderr)

kept = 0
with gzip.open(a.out, "wt", encoding="utf8", compresslevel=6) as out:
    for dom, name, l0, kind, n, countries, cc, loc, names in rows:
        if dom in known or HOSTED.search(dom) or l0 == "geographic_entities" or not name or len(name) < 2:
            continue
        if UNWANTED.search(kind) or UNWANTED.search(name) or UNWANTED.search(dom):
            continue
        # One domain used by many differently named places is a directory or a landlord, not one organisation's own site.
        if names > 3 and names > n * 0.5:
            continue
        category = "government" if GOVERNMENT.search(kind) else "finance" if FINANCE.search(kind) else "media" if MEDIA.search(kind) else CATEGORY.get(l0, "business")
        place = f"{loc}, {cc}" if n == 1 and loc and cc else cc if countries == 1 else ""
        clean = lambda s: re.sub(r"[\t\r\n|]+", " ", s).strip()
        out.write(f"{category}\t{dom}\t{clean(name)[:80]}\t{clean(place)[:60]}\n")
        kept += 1
print(f"{kept} organisations written to {a.out}", file=sys.stderr)
