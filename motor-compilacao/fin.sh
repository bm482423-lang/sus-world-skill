bash comp_last.sh 6 el-calcetin 57.0
cd /tmp/seg; ffmpeg -v error -y -f concat -safe 0 -i l.txt -i /tmp/mix.m4a -map 0:v -map 1:a -c:a copy -c:v libx264 -preset fast -crf 23 -g 60 -color_range tv -colorspace bt709 -movflags +faststart /tmp/final.mp4; echo ok >/tmp/fin.ok
