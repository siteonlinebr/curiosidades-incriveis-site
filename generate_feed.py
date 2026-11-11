#!/usr/bin/env python3
import json
import os
import re
from datetime import datetime, timezone
from email.utils import format_datetime

BASE_URL = "https://curiosidadesincriveis.online"

# 1. Load news data
with open("news-data.js", "r", encoding="utf-8") as f:
    content = f.read()

# Extract officialNews array JSON
match = re.search(r"const officialNews = (\[.*?\]);", content, re.DOTALL)
if not match:
    raise ValueError("Could not find officialNews in news-data.js")

news_items = json.loads(match.group(1))

# 2. Extract article data from artigos/*.html
articles = []
artigos_dir = "artigos"
for fname in sorted(os.listdir(artigos_dir)):
    if not fname.endswith(".html") or fname == "exemplo-artigo.html":
        continue
    fpath = os.path.join(artigos_dir, fname)
    with open(fpath, "r", encoding="utf-8") as f:
        html = f.read()

    # Extract title
    title_m = re.search(r"<title>(.*?)(?:—|•|\|).*?</title>", html, re.DOTALL)
    title = title_m.group(1).strip() if title_m else fname.replace(".html", "").replace("-", " ").title()

    # Extract description
    desc_m = re.search(r'<meta\s+name="description"\s+content="(.*?)"', html, re.DOTALL)
    desc = desc_m.group(1).strip() if desc_m else ""

    # Extract published date from schema or fallback
    date_m = re.search(r'"datePublished":\s*"([^"]+)"', html)
    if date_m:
        date_str = date_m.group(1)
        try:
            if "T" in date_str:
                dt = datetime.fromisoformat(date_str.replace("Z", "+00:00"))
            else:
                dt = datetime.strptime(date_str, "%Y-%m-%d").replace(tzinfo=timezone.utc)
        except Exception:
            dt = datetime(2026, 10, 20, 12, 0, 0, tzinfo=timezone.utc)
    else:
        dt = datetime(2026, 10, 20, 12, 0, 0, tzinfo=timezone.utc)

    # Extract section / category
    sec_m = re.search(r'"articleSection":\s*"([^"]+)"', html)
    section = sec_m.group(1).strip() if sec_m else "Artigos"

    articles.append({
        "title": title,
        "link": f"{BASE_URL}/artigos/{fname}",
        "guid": f"{BASE_URL}/artigos/{fname}",
        "description": desc,
        "category": section,
        "pubDate": dt,
        "type": "artigo"
    })

# Format news items
formatted_news = []
for n in news_items:
    try:
        pub_dt = datetime.fromisoformat(n["publishedAt"].replace("Z", "+00:00"))
    except Exception:
        pub_dt = datetime.now(timezone.utc)

    link = f"{BASE_URL}/{n['link']}"
    formatted_news.append({
        "title": n["title"],
        "link": link,
        "guid": link,
        "description": n["summary"],
        "category": n.get("category", "Notícias"),
        "pubDate": pub_dt,
        "type": "noticia"
    })

# Combine and sort all by publication date descending
all_items = formatted_news + articles
all_items.sort(key=lambda x: x["pubDate"], reverse=True)

# Build RSS XML
now_rfc = format_datetime(datetime.now(timezone.utc))

rss_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Curiosidades Incríveis — Notícias e Artigos</title>
    <link>{BASE_URL}/</link>
    <description>Notícias checadas, descobertas científicas, tecnologia, mistérios da história e curiosidades fascinantes do mundo e do universo.</description>
    <language>pt-BR</language>
    <lastBuildDate>{now_rfc}</lastBuildDate>
    <atom:link href="{BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
"""

for item in all_items:
    title_esc = item["title"].replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    desc_esc = item["description"].replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    cat_esc = item["category"].replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    pub_rfc = format_datetime(item["pubDate"])

    rss_xml += f"""    <item>
      <title>{title_esc}</title>
      <link>{item['link']}</link>
      <guid isPermaLink="true">{item['guid']}</guid>
      <pubDate>{pub_rfc}</pubDate>
      <category>{cat_esc}</category>
      <description>{desc_esc}</description>
    </item>
"""

rss_xml += """  </channel>
</rss>
"""

# Write to feed.xml and public/feed.xml
with open("feed.xml", "w", encoding="utf-8") as f:
    f.write(rss_xml)

with open("public/feed.xml", "w", encoding="utf-8") as f:
    f.write(rss_xml)

print(f"Generated feed.xml successfully with {len(all_items)} items ({len(formatted_news)} news, {len(articles)} articles).")
