# nuevo.sh DIR [FRAMES] [SET] : working folder ready for a new video (about 1 min). SET = a folder of cenarios-extra to take the set from
set -e; M=$(cd "$(dirname "$0")"; pwd); D=$1; mkdir -p "$D"; [ -z "$(ls -A "$D")" ] || { echo "not empty: $D"; exit 1; }
cp -r "$M"/. "$D"/; cd "$D"; rm -rf cenarios-extra base story.js post.js mix2.py sheet.sh mirror.js nuevo.sh README.md API.md ULTIMO; cp -r "$M"/base/. .
echo ${2:-2190} > NF; sed -i "s/-t [0-9.]* v1.mp4/-t \$(python3 -c \"print(\$(cat NF)\/30)\") v1.mp4/" enc.sh
[ -n "$3" ] && { mkdir antes; cp "$M"/cenarios-extra/$3/* antes/; }
npm i --ignore-scripts --no-audit --no-fund --silent > npm.log 2>&1; sed 's/BUNDLE/main.b.js/' page.html > main.html
echo "ready: $D"; ls sculta/*.sculta | xargs -n1 basename -s .sculta | tr '\n' ' '
echo; echo "next: write set.js + story.js, then: bash objetos.sh NAME... ; ROW=3 bash par.sh folha.jpg 0 1 2"
