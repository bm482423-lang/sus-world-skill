import json,re
W=json.load(open('words.json'));H=open('ejemplos/siete-ovejas.ass').read().split('Dialogue')[0]
corta={'con','de','la','el','y','no','a','en','su','se','lo','le','ni','las','para','más','al','él','está','ella','ya','dos','una'}
g=[];cur=[]
fin={}
for i,(w,a,b) in enumerate(W):
    gap=W[i+1][1]-b if i+1<len(W) else 9
    cur.append((w,a,b));txt=' '.join(x[0] for x in cur)
    nxt=W[i+1][0] if i+1<len(W) else ''
    mayus=nxt[:1] in '¡¿' or nxt[:1].isupper() and nxt not in('Lucera','Pita','Pita,','SUBIR')
    if len(cur)>1 and cur[-2][0]=='en' and w=='ella':mayus=True
    if w[-1] in '.?!:…' or w=='Yo,':mayus=True
    if mayus or gap>.35 or len(cur)>=2 and w.lower().strip('¡¿!?,') not in corta or len(cur)>=3 or len(txt)>11:g.append(cur);cur=[]
f=lambda t:'0:%02d:%05.2f'%(t//60,t%60)
o=H
for i,c in enumerate(g):
    a=c[0][1]-.03;n=g[i+1][0][1]-.03 if i+1<len(g) else 99;b=min(n,c[-1][2]+.35)
    t=' '.join(x[0] for x in c).upper().replace(',','')
    o+='Dialogue: 0,%s,%s,a,{\\fscx80\\fscy80\\t(0,90,\\fscx100\\fscy100)}%s\n'%(f(max(0,a)),f(b),t)
open('sub.ass','w').write(o);print(' | '.join(' '.join(x[0] for x in c) for c in g))
