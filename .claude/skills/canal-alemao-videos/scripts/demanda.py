#!/usr/bin/env python3
"""Rank topics by real reader interest: Wikipedia page views (last 12 months) in German and English.
usage: python3 demanda.py "Adolf_Dassler" "Ludwig_II._(Bayern)" ...   (German Wikipedia article titles)
The English title is looked up through the German article's language links."""
import json, sys, time, urllib.error, urllib.parse, urllib.request, datetime as dt
UA = {'User-Agent': 'canal-video-research/1.0'}
def get(url):
    for k in range(5):
        try:
            time.sleep(0.4)
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20) as r: return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 404: raise
            time.sleep(2 * (k + 1))
        except Exception: time.sleep(2 * (k + 1))
    raise RuntimeError('failed: ' + url)
end = dt.date.today().replace(day=1) - dt.timedelta(days=1); start = (end - dt.timedelta(days=365)).replace(day=1)
def views(lang, title):
    t = urllib.parse.quote(title.replace(' ', '_'), safe='')
    u = f'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/{lang}.wikipedia/all-access/user/{t}/monthly/{start:%Y%m%d}/{end:%Y%m%d}'
    try: return sum(i['views'] for i in get(u)['items'])
    except Exception: return 0
def en_title(de):
    u = 'https://de.wikipedia.org/w/api.php?action=query&prop=langlinks&lllang=en&format=json&titles=' + urllib.parse.quote(de)
    try:
        p = next(iter(get(u)['query']['pages'].values())); return p['langlinks'][0]['*']
    except Exception: return None
rows = []
for de in sys.argv[1:]:
    en = en_title(de); rows.append((de, views('de', de), en, views('en', en) if en else 0))
rows.sort(key=lambda r: -r[1])
print(f'Wikipedia page views {start:%Y-%m} to {end:%Y-%m}')
print(f"{'tema (de)':40} {'views de':>10} {'views en':>10}")
for de, vd, en, ve in rows: print(f'{de:40} {vd:>10,} {ve:>10,}')
