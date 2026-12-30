# bash render.sh NFRAMES  -> f/00000.jpg... (retoma lo que falte)
mkdir -p f; for i in $(seq 0 $(($1-1)));do [ -s f/$(printf %05d $i).jpg ]||echo $i;done | xargs -P4 -n6 bash -c 'OUT=f ./r 1080 1920 2 "$@"; for i in "$@";do n=f/$(printf %05d $i);ffmpeg -v error -y -i $n.ppm -q:v 1 -qmin 1 $n.jpg&&rm $n.ppm;done' _
