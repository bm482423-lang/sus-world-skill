import sys;from PIL import Image,ImageDraw
n=sys.argv[1];c=int(sys.argv[2]);F=sys.argv[3:];w,h=640,360
o=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for i,f in enumerate(F):
    im=Image.open(f'st/{f.replace(":","_")}.jpg').resize((w,h));o.paste(im,(i%c*w,i//c*h));ImageDraw.Draw(o).text((i%c*w+4,i//c*h+4),f,fill='yellow')
o.save(n,quality=88)
