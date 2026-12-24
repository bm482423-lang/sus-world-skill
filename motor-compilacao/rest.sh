sed -i 's/-crf 17/-crf 20/' comp.sh
sed -i 's/-crf 17/-crf 20/' comp.sh
(ffmpeg -v error -y -framerate 30 -i /tmp/fr/c7/%05d.jpg -vf "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p" -r 30 -c:v libx264 -preset veryfast -crf 19 -video_track_timescale 30000 -color_range tv -colorspace bt709 /tmp/seg/c7.mp4; echo ok >/tmp/seg/c7.ok) &
i=1; for x in "el-penal 54.05 813" "la-tejedora 58.95 887" "los-deseos 50.55 761" "el-cambio 53.35 803" "el-perro 56.85 855" "el-calcetin 57.0 858"; do set -- $x; while [ $(ls /tmp/fr/p$i/*.jpg 2>/dev/null|wc -l) -lt $3 ]; do sleep 2; done; sleep 1; bash comp.sh $i $1 $2; echo ok >/tmp/seg/p$i.ok; i=$((i+1)); done; wait; echo ok>/tmp/seg/all.ok
