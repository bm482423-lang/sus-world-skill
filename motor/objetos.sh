# objetos.sh [name...] : builds sculta/<name>.sculta into .glb and a 4-view .png (all of them with no argument)
cd "$(dirname "$0")"; [ $# -eq 0 ] && set -- $(ls sculta/*.sculta | xargs -n1 basename -s .sculta); r=0
for n in "$@"; do node_modules/.bin/sculta eval --strict --critique --profile visual --scene --smooth 40 --out sculta/$n.glb --render sculta/$n.png --view quad --size 1000 sculta/$n.sculta > sculta/$n.log 2>&1 && echo "OK $n" || { r=1; echo "FAIL $n"; grep -v "^-\|tags" sculta/$n.log | head; }; done; exit $r
