# hoja.sh VIDEO FROM TO STEP OUT [COLS=8] [WIDTH=200] : contact sheet of an mp4, one picture every STEP seconds
c=${6:-8}; n=$(python3 -c "import math;print(math.ceil(round(($3-$2)/$4,3)/$c))")
ffmpeg -v error -y -ss $2 -to $3 -i "$1" -vf "fps=1/$4,scale=${7:-200}:-1,tile=${c}x$n" -frames:v 1 "$5" && echo "$5 ${c}x$n"
