"""python3 baixar-todos.py RESPOSTA.txt: baixa todos os sons para a/ e a transcrição para scribe.json. NOMES: primeiras 2 letras do pedido -> nome do ficheiro."""
NOMES={'[n':'voz'}
import json,re,subprocess
from concurrent.futures import ThreadPoolExecutor as T
s=open([__import__('sys').argv[1]][0]).read();i=s.index('{"generation_links"');j=json.JSONDecoder().raw_decode(s[i:])[0]
g={x['id']:x for x in j['generations']};n={};J=[]
for l in j['generation_links']:
    if l['kind']!='audio':continue
    p=g[l['generation_id']]['prompt'];k=NOMES.get(p[:2]) or re.sub(r'\W+','_',p[:12].lower());n[k]=n.get(k,0)+1
    J.append((f'a/{k}{n[k]}.mp3',l['fallback_download_url']))
def d(x):
    r=subprocess.run(['curl','-sSf','-o',x[0],x[1]],capture_output=True,text=True);v=subprocess.run(f"ffmpeg -i {x[0]} -af volumedetect -f null - 2>&1|grep -E 'Duration|mean_v|max_v'|sed 's/.*]//'|cut -c1-28|tr '\\n' ' '",shell=True,capture_output=True,text=True).stdout;return x[0]+r.stderr+v
print('\n'.join(T(8).map(d,J)))
t=[x for x in j['transcripts']][0]['words'];json.dump(t,open('scribe.json','w'),ensure_ascii=False)
