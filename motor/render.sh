# render.sh [WORKERS=4] : all frames to /tmp/fr, resumable (deletes nothing: remove the frames that changed first)
N=${1:-4}; NF=$(cat NF); python3 build.py; npx esbuild main.js --bundle --outfile=main.b.js --log-level=warning
for((w=0;w<N;w++));do node render.mjs 82$((10+w)) $w $N 0 $NF > r$w.log 2>&1 & done; wait; echo "$(ls /tmp/fr/*.jpg | wc -l) of $NF frames"
