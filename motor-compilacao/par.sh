one(){ i=$1; while [ $(ls /tmp/fr/p$i/*.jpg 2>/dev/null|wc -l) -lt $4 ]; do sleep 2; done; bash comp.sh $i $2 $3; echo ok >/tmp/seg/p$i.ok; }
export -f one
printf '%s\n' "2 la-tejedora 58.95 887" "3 los-deseos 50.55 761" "4 el-cambio 53.35 803" "5 el-perro 56.85 855" "6 el-calcetin 57.0 858" | xargs -P3 -I{} bash -c 'one {}'
echo ok >/tmp/seg/all.ok
