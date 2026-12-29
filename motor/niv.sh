# niv.sh FILE... : loudness of each second in dB, one line per file (to see where a track is full or dies)
for f in "$@"; do echo "$f: $(ffmpeg -nostdin -v error -i "$f" -f f32le -ac 1 -ar 8000 - | python3 -c "import sys,numpy as np;x=np.frombuffer(sys.stdin.buffer.read(),np.float32);print(*[round(20*np.log10(np.sqrt((x[i:i+8000]**2).mean())+1e-6)) for i in range(0,len(x),8000)])")"; done
