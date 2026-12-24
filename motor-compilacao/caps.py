import subprocess,numpy as np,sys
from PIL import Image,ImageDraw,ImageFont
V='/home/user/bm482423-lang/sus-world-media/videos/'
def run(f):
    W,H=540,60
    raw=subprocess.run(['ffmpeg','-v','error','-i',V+f+'.mp4','-vf','fps=10,crop=1080:120:0:1196,scale=540:60','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    A=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)
    out=[];prev=None
    for i,a in enumerate(A):
        x=a.astype(int);m=(x.min(2)>225)|((x.max(2)>200)&(x.max(2)-x.min(2)>150))
        # keep glyph pixels that have near-black neighbours row wise
        d=(x.max(2)<60);w=np.zeros_like(m)
        dd=d.copy()
        for s in range(1,9): dd[:,s:]|=d[:,:-s];dd[:,:-s]|=d[:,s:]
        m&=dd;m=m[8:52,60:480]
        if prev is None or (m^prev).sum()>.5*max(m.sum(),prev.sum(),60): out.append((i,a))
        prev=m
    cols=11;cw,ch=166,28;rows=(len(out)+cols-1)//cols
    o=Image.new('RGB',(cols*cw,rows*ch));dr=ImageDraw.Draw(o)
    for k,(i,a) in enumerate(out):
        im=Image.fromarray(A[min(i+1,len(A)-1)][8:52,80:460]).resize((138,22));x,y=k%cols*cw,k//cols*ch
        o.paste(im,(x+27,y+3));dr.text((x+1,y+8),f'{i/10:.1f}',fill='yellow')
    o.save(f'/tmp/cs/w_{f}.png');print(f,len(out),o.size)
from multiprocessing import Pool
Pool(4).map(run,'la-pizza el-penal la-tejedora los-deseos el-cambio el-perro el-calcetin'.split())
