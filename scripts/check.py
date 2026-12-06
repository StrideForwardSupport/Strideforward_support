"""Check generated pages, local links and key content safeguards."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
ROOT=Path(__file__).resolve().parents[1]; DIST=ROOT/'dist'
class Page(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.ids=set();self.headings=0;self.title=False;self.images=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.add(a['id'])
  if tag=='h1':self.headings+=1
  if tag=='title':self.title=True
  if tag=='img':self.images.append(a)
  for k in ('href','src'):
   if k in a:self.links.append(a[k])
errors=[]; pages={p:Page() for p in DIST.glob('*.html')}
for p,parsed in pages.items():parsed.feed(p.read_text())
for p,parsed in pages.items():
 if parsed.headings!=1:errors.append(f'{p.name}: expected one H1, found {parsed.headings}')
 if not parsed.title:errors.append(f'{p.name}: missing title')
 for im in parsed.images:
  if not im.get('alt'):errors.append(f'{p.name}: missing image alternative')
 for url in parsed.links:
  parts=urlsplit(url)
  if parts.scheme or parts.netloc or url.startswith('data:'):continue
  target=(p.parent/unquote(parts.path)).resolve() if parts.path else p.resolve()
  if not target.exists():errors.append(f'{p.name}: missing {url}')
  if parts.fragment and target.suffix=='.html':
   other=pages.get(target) or pages.get(Path(target))
   if other is None:
    other=Page();other.feed(target.read_text())
   if parts.fragment not in other.ids:errors.append(f'{p.name}: missing fragment {url}')
 if 'Preparing to launch' not in p.read_text():errors.append(f'{p.name}: missing preview status')
if errors:raise SystemExit('\n'.join(errors))
print(f'PASS: {len(pages)} pages; local assets, links, fragments, H1s, titles and image alternatives checked.')
