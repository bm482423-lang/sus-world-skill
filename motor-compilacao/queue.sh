while pgrep -f "render.mjs c" >/dev/null; do sleep 2; done
for w in 0 1 2 3; do node render.mjs p $w 4 >/tmp/rp$w.log 2>&1 & done; wait; echo done >/tmp/fr/pdone
