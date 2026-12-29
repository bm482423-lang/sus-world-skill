"""yt.py "phrase" ... [--n 20] [--desc] : first YouTube results per phrase, short: views | title. Repeats are left out.
--desc adds the start of the description. To check copies of a premise before writing (R8)."""
import sys,re,json,subprocess,urllib.parse
a=sys.argv[1:];desc='--desc' in a;a=[x for x in a if x!='--desc'];N=20
if '--n' in a: i=a.index('--n');N=int(a[i+1]);del a[i:i+2]
def walk(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k in('videoRenderer','shortsLockupViewModel') and isinstance(v,dict): yield k,v
            else: yield from walk(v)
    elif isinstance(o,list):
        for v in o: yield from walk(v)
seen=set()
for q in a:
    h=subprocess.run(['curl','-sL','-m','30','-H','Cookie: CONSENT=YES+1','-H','Accept-Language: es-MX,es;q=0.9','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36','https://www.youtube.com/results?search_query='+urllib.parse.quote(q)],capture_output=True,text=True).stdout
    m=re.search(r'ytInitialData\s*=\s*(\{.*?\});\s*</script>',h,re.S)
    if not m: print(f'## {q}: NO ANSWER ({len(h)} bytes)');continue
    out=[];rep=tot=0
    for k,v in walk(json.loads(m[1])):
        if tot>=N: break
        if k=='videoRenderer':
            id=v.get('videoId');t=''.join(r['text'] for r in v.get('title',{}).get('runs',[]));w=v.get('shortViewCountText',{}).get('simpleText','')
            d=''.join(r['text'] for r in (v.get('detailedMetadataSnippets') or [{}])[0].get('snippetText',{}).get('runs',[]))
        else:
            o=v.get('overlayMetadata',{});id=v.get('entityId');t=o.get('primaryText',{}).get('content','');w=' '.join(x.get('text',{}).get('content','') for x in o.get('secondRow',{}).get('metadataParts',[])) or o.get('secondaryText',{}).get('content','');d=''
        if not t: continue
        tot+=1
        if id in seen: rep+=1;continue
        seen.add(id);w=re.sub(r' (de )?(visualizaciones|vistas|views).*','',w);out.append(f'{w} | {t[:90]}'+(f' — {d[:140]}' if desc and d else ''))
    print(f'## {q} ({tot} seen, {rep} repeated)');print('\n'.join(out))
