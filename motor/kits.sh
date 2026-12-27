# kits.sh : downloads the ready-made CC0 models into kits/ (about 60 MB, not in git). kits.sh find WORD... lists names and sizes in metres.
set -e; cd "$(dirname "$0")"
if [ "$1" = find ]; then shift; node -e '
const fs=require("fs"),q=process.argv.slice(1).map(s=>s.toLowerCase());for(const f of fs.readdirSync("kits").filter(f=>/^catalog.*json$/.test(f)))for(const e of JSON.parse(fs.readFileSync("kits/"+f)).entries)
if(q.every(s=>(e.id+" "+(e.tags||[]).join(" ")).toLowerCase().includes(s)))console.log(e.id,Object.values(e.dimensions||{}).join(" x "));' "$@"; exit; fi
[ -f kits/catalog-games.json ] && { echo "kits/ ready"; exit; }
mkdir -p kits
get(){ # package version short-name
  local tmp; tmp=$(mktemp -d); (cd "$tmp" && npm pack "@nice2dev/$1@$2" --silent --ignore-scripts >/dev/null && tar xzf ./*.tgz --no-same-owner --exclude='*/thumbnails/*')
  cp "$tmp/package/THIRD_PARTY_NOTICES.md" "kits/LICENCES-$3.md"; cp -r "$tmp/package/files/." kits/; mv kits/catalog.json "kits/catalog-$3.json"; }
get assets-3d 1.0.0 home; get assets-3d-games 1.1.0 games
echo "kits/ ready: $(find kits -name '*.glb' | wc -l) models"
