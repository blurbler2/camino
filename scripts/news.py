"""Generate a small, static news edition for Camino, using only the standard library."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, HTTPRedirectHandler, build_opener
import argparse
import html
import json
import re
import sys
import xml.etree.ElementTree as ET

BASE = Path(__file__).resolve().parents[1]
EC = 'https://www.eluniverso.com/arc/outboundfeeds/'
EP = 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/'
SOURCES = {
    'Ecuador': ('El Universo', EC+'rss/category/noticias/?outputType=xml&sort=first_publish_date%3Adesc&website=el-universo'),
    'México': ('EL PAÍS', EP+'section/mexico/portada'),
    'Colombia': ('EL PAÍS', EP+'section/america-colombia/portada'),
    'Chile': ('EL PAÍS', EP+'section/chile/portada'),
    'Argentina': ('EL PAÍS', EP+'section/argentina/portada'),
    'España': ('EL PAÍS', EP+'portada'),
    'América': ('EL PAÍS', EP+'section/america/portada'),
    'Ecuador · Provincias': ('El Universo', EC+'rss-subsection/noticias/ecuador?outputType=xml'),
}

VOCAB = BASE/'src/news-words.txt'
OUTPUT = BASE/'src/edition.json'
LIMIT = 3_000_000
NEWS_HOSTS = ('eluniverso.com', 'elpais.com')
FEED_HOSTS = {urlsplit(u).hostname for _,u in SOURCES.values()}


def load_forms():
    lookup = {}
    for i, row in enumerate(VOCAB.read_text(encoding='utf8').splitlines()):
        topic, spanish, german, variants = row.split('|')
        for variant in variants.split(','):
            if not variant or variant in lookup:
                raise ValueError(f'Check variant on line {i+1}: {variant}')
            lookup[variant] = i
    return lookup


FORMS = load_forms()
PATTERN = re.compile(r'(?<!\w)(?:' + '|'.join(map(re.escape, sorted(FORMS, key=len, reverse=True))) + r')(?!\w)', re.I)


def safe_url(url, feed=False):
    if not url or re.search(r'[\s<>"\\\x00-\x1f]',url):
        return False
    try:
        parts = urlsplit(url)
        host = parts.hostname or ''
        if parts.scheme != 'https' or parts.username is not None or parts.port not in (443,None):
            return False
        return host in FEED_HOSTS if feed else any(host == h or host.endswith('.'+h) for h in NEWS_HOSTS)
    except ValueError:
        return False


class SafeRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not safe_url(newurl, feed=True):
            raise ValueError('Unexpected feed redirect')
        return super().redirect_request(req,fp,code,msg,headers,newurl)


def fetch(url):
    if not safe_url(url,feed=True):
        raise ValueError('Invalid feed')
    req = Request(url,headers={'User-Agent':'CaminoSpanish/0.3 (educational RSS reader)'})
    with build_opener(SafeRedirect()).open(req, timeout=16) as response:
        return response.read(LIMIT+1)


def parse(data, region, now):
    if len(data)>LIMIT or b'\x00' in data or re.search(br'<!DOCTYPE|<!ENTITY',data,re.I):
        raise ValueError('Unsupported feed')
    root = ET.fromstring(data)
    if root.tag != 'rss':
        raise ValueError('Expected RSS')
    articles = []
    for item in root.findall('channel/item')[:250]:
        url = (item.findtext('link') or '').strip().split('#')[0].split('?')[0]
        if not safe_url(url):
            continue
        try:
            date = parsedate_to_datetime(item.findtext('pubDate') or '')
            if date.tzinfo is None or not now-timedelta(days=5)<=date<=now+timedelta(minutes=10):
                continue
        except (TypeError,ValueError,OverflowError):
            continue
        title = ' '.join(html.unescape(item.findtext('title') or '').split())
        if not 12<=len(title)<=360 or '<' in title or '>' in title:
            continue
        if not PATTERN.search(title):
            continue
        articles.append(dict(url=url,title=title,region=region,source=SOURCES[region][0],
                             date=date.astimezone(timezone.utc).isoformat()))
    return articles


def excerpt(title, target):
    # Return at most 12 words of the headline around the term. Never copy article bodies.
    tokens = list(re.finditer(r'\S+',title))
    center = next(i for i,t in enumerate(tokens) if t.end()>target.start())
    offset = max(0,min(center-4,len(tokens)-12))
    section = tokens[offset:offset+12]
    return ('… ' if offset else '')+title[section[0].start():section[-1].end()]+(' …' if offset+12<len(tokens) else '')


def select(groups, now):
    seen_links, seen_titles, seen_words = set(),set(),set()
    stories = []
    # Rotate through editions. Prefer local reporting and avoid identical wire stories.
    for _ in range(2):
        for region in SOURCES:
            candidates = []
            for article in groups.get(region,[]):
                title, url = article['title'],article['url']
                key = re.sub(r'\W','',title.lower())
                if url in seen_links or key in seen_titles:
                    continue
                found = [m for m in PATTERN.finditer(title) if m[0].lower() in FORMS and FORMS[m[0].lower()] not in seen_words]
                if not found:
                    continue
                clip = excerpt(title,found[0])
                ids = {}
                for m in PATTERN.finditer(clip):
                    idx = FORMS.get(m[0].lower())
                    if idx is not None and idx not in seen_words:
                        ids.setdefault(idx,m[0])
                local = region.startswith('Ecuador') or {'México':'/mexico/', 'Argentina':'/argentina/',
                        'Colombia':'/america-colombia/', 'España':'/espana/', 'Chile':'/chile/',
                        'América':'/america/'}.get(region,'') in url
                if ids:
                    recent = datetime.fromisoformat(article['date'])>=now-timedelta(hours=36)
                    score = (recent,local,min(3,len(ids)),article['date'])
                    candidates.append((score,article,clip,ids,key))
            if not candidates:
                continue
            _,art,clip,ids,key=max(candidates,key=lambda v:v[0])
            hits = [{'id':i,'form':form} for i,form in list(ids.items())[:3]]
            seen_links.add(art['url'])
            seen_titles.add(key)
            seen_words.update(t['id'] for t in hits)
            stories.append({**art,'title':clip,'hits':hits})
    return stories


def generate(now, downloader=fetch):
    def worker(region):
        try:
            articles = parse(downloader(SOURCES[region][1]),region,now)
            if articles:
                return region,articles
            print(f'::warning::{region} · No recent vocabulary matches',file=sys.stderr)
        except Exception as exc:
            print(f'::warning::{region} · {type(exc).__name__}',file=sys.stderr)
        return region,[]
    with ThreadPoolExecutor(max_workers=4) as pool:
        groups=dict(pool.map(worker,SOURCES))
    stories=select(groups,now)
    return dict(generated=now.isoformat(),feeds=sum(bool(g) for g in groups.values()),stories=stories)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--allow-fallback',action='store_true',help='Use bundled edition if feeds fail on a code push')
    args=parser.parse_args()
    edition=generate(datetime.now(timezone.utc).replace(microsecond=0))
    stories=edition['stories']
    if len(stories)<3 or len({s['region'].split(' ·')[0] for s in stories})<2:
        print('::warning::Insufficient coverage. Retaining last edition.')
        return 0 if args.allow_fallback else 1
    OUTPUT.write_text(json.dumps(edition,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print(f"{edition['feeds']} feeds · {len(stories)} articles · {sum(len(s['hits']) for s in stories)} terms")
    return 0


if __name__ == '__main__':
    sys.exit(main())
