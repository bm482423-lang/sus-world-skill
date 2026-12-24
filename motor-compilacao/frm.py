from PIL import Image,ImageDraw,ImageFilter
S=3;w,h=768,960
m=Image.new('L',(w*S,h*S),0);ImageDraw.Draw(m).rounded_rectangle((0,0,w*S-1,h*S-1),44*S,fill=255);m.resize((w,h),Image.LANCZOS).save('mask.png')
W,H=w+92,h+92
g=Image.new('RGBA',(W,H),(255,140,30,0));a=Image.new('L',(W,H),0);ImageDraw.Draw(a).rounded_rectangle((30,20,W-31,H-41),58,fill=230);g.putalpha(a.filter(ImageFilter.GaussianBlur(15)))
f=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(f)
d.rounded_rectangle((32*S,22*S,(46+w+14)*S,(36+h+14)*S),58*S,fill='#17121f');d.rounded_rectangle((37*S,27*S,(46+w+9)*S,(36+h+9)*S),53*S,fill='#ffb52e');d.rounded_rectangle((41*S,31*S,(46+w+5)*S,(36+h+5)*S),49*S,fill='#17121f')
g.alpha_composite(f.resize((W,H),Image.LANCZOS));g.save('frame.png')
