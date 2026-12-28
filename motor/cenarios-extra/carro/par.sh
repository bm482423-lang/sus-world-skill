# par.sh out t... : stills in 3 processes, one sheet
o=$1; shift; rm -rf st; mkdir st; python3 build.py; npx esbuild main.js --bundle --outfile=main.b.js --log-level=warning
a=("$@"); for w in 0 1 2; do q=(); for((i=w;i<${#a[@]};i+=3));do q+=(${a[i]});done; [ ${#q[@]} -gt 0 ] && node stills.mjs 811$w "${q[@]}" | grep -E "ERR" & done; wait
ffmpeg -v error -y -pattern_type glob -i 'st/*.jpg' -vf "scale=360:-1,tile=${COL:-6}x${ROW:-2}" -frames:v 1 $o
