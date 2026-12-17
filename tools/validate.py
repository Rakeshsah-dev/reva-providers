"""Sanity-check the public catalogue before shipping it."""
from pathlib import Path
from urllib.parse import urlparse
import json,re
p=Path(__file__).resolve().parents[1]/'catalog/kairo.json'
registry=json.loads(p.read_text(encoding='utf-8'))
engines={'web','index','json','addon','playlist','archive','youtube','personal','drama','feed'}
assert registry['version']==1 and 0 < p.stat().st_size < 1024*1024
def endpoint(url):
    u=urlparse(url)
    assert u.scheme=='https' and u.hostname and not u.username and not u.password, url
    assert u.hostname.lower() not in ['localhost','127.0.0.1','::1']
    assert not re.search(r'(?i)vega-providers|zenda-cross|[?&](token|password|api_key|signature)=',url)
keys=set()
for s in registry['sources']:
    assert s['id'] not in keys and re.fullmatch('[a-z0-9-]+',s['id'])
    keys.add(s['id'])
    assert s['name'].strip() and s['group'] in ['Anime','Series','Movies','Live TV']
    assert type(s['active']) is bool and s['engine'] in engines
    if s['engine']!='personal' or s.get('origin'): endpoint(s['origin'])
    for group in s.get('sections',[]):
        assert group['path'].startswith('/') and not group['path'].startswith('//')
    if s['engine']=='personal':assert s.get('reason')
assert keys and len(keys)<=300
for f in registry['featured']:
    assert f['title'] and f['streams']
    for item in f['streams']:
        assert item['label']
        endpoint(item['url'])
    if f.get('image','').startswith('asset:'):assert (p.parents[1]/'app/assets'/f['image'][6:]).is_file()
    elif f.get('image'):endpoint(f['image'])
print(f"{len(keys)} sources, {sum(s['active'] for s in registry['sources'])} enabled by default, {len(registry['featured'])} featured titles")
