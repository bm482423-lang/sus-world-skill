"""baixar.py OUT_DIR < text : downloads ElevenLabs results without retyping long addresses.
Give it on stdin, or as files after OUT_DIR, anything that holds the tool's answer (saved result file, JSON, pasted text).
Lines "name=<address>" choose the file name; other addresses become 1.mp3, 2.mp3..."""
import sys,re,os,subprocess
out=sys.argv[1];os.makedirs(out,exist_ok=True)
txt='\n'.join(open(f).read() for f in sys.argv[2:]) if len(sys.argv)>2 else sys.stdin.read()
txt=txt.replace('\\u0026','&').replace('\\/','/').replace('&amp;','&')
seen=set();n=0
for name,u in re.findall(r'(?:^|\s)?(?:([\w-]+)=)?(https://[^\s"\'<>\\]+)',txt,re.M):
    k=u.split('?')[0]
    if k in seen or not re.search(r'storage\.googleapis\.com|elevenlabs',u) or not re.search(r'\.(mp3|wav|m4a|ogg)|audio',u): continue
    n+=1;f=f"{out}/{name or n}.mp3"
    r=subprocess.run(['curl','-sSfL','-m','120','-o',f,u],capture_output=True,text=True)
    if r.returncode: print('FAIL',k[-60:],r.stderr.strip()[:120]);continue
    seen.add(k);d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip()
    print(f,d,'s')
if not n: print('no audio address found')
